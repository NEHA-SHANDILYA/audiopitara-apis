const FeaturedStreamingBusiness = require("../../business.layer/FeaturedStreaming.business");
const RSSbuisness = require("../../business.layer/rss.buisness");
const {
  successResponse,
  errorResponse,
} = require("../../../utils/helper/response");
const { handleJSON } = require("../../../utils/helper/showModifier");
const builder = require("xmlbuilder");
const cron = require("node-cron");
const CronJob = require("cron").CronJob;
let Parser = require("rss-parser");
let parser = new Parser();
const { fetchImportShows } = require("../FeaturedStreaming.controller");
const { modifiedObject } = require("../../../utils/helper/showPayload");
const {
  convertTo24HourFormat,
} = require("../../../utils/helper/hourConverter");
const { getCronExpression } = require("../../../utils/helper/cronExpression");
const { updateFeed } = require("../../dal/rss.dal");
const FeaturedStreaming = require("../../models/FeaturedStreaming.model");
const Feeds = require("../../models/rss.model");

const getRssByID = async (req, res) => {
  try {
    const showId = req.params.id;
    const show = await FeaturedStreamingBusiness.getShowById(showId);
    const rssDetails = handleJSON(show);
    if (!show) {
      return errorResponse(res, "Show not found", 404);
    }
    const rss = builder
      .create(rssDetails, { version: "1.0", encoding: "UTF-8" })
      .end({ pretty: true });
    res.set("Content-Type", "application/rss+xml");
    res.send(rss);
  } catch (err) {
    console.log("err", err?.message);
    return errorResponse(res, "An error occurred while fetching the show", 500);
  }
};

let scheduledTasks = {};

const updateSchedule = async () => {
  try {
    const feeds = await RSSbuisness.getFeeds();
    const filteredFeeds = feeds.filter(
      (feed) => feed?.publish_frequency?.toLowerCase() !== "complete"
    );

    for (const taskId in scheduledTasks) {
      if (scheduledTasks[taskId]) {
        scheduledTasks[taskId].stop();
        console.log(`Stopped task for ${taskId}`);
      }
    }
    scheduledTasks = {};

    filteredFeeds.forEach((feed) => {
      const {
        feed_url,
        publish_time,
        publish_frequency,
        publish_day,
        publish_month,
      } = feed;

      const cronExpression = getCronExpression(
        publish_frequency,
        publish_time,
        publish_day,
        publish_month
      );

      const taskId = `${feed_url}-${publish_time}`;
      scheduledTasks[taskId] = new CronJob(
        cronExpression,
        async () => {
          await fetchShows(feed_url);
        },
        null,
        true,
        "Asia/Kolkata"
      );
      // console.log(`Scheduled task for ${feed_url} at ${publish_time} IST daily.`);
    });
  } catch (error) {
    console.error("Error fetching feed details:", error);
  }
};

// updateSchedule()
//   .then(() => {
//     console.log("Schedule updated successfully.");
//   })
//   .catch((error) => {
//     console.error("Failed to update schedule:", error);
//   });

const fetchShows = async (url, retries = 2, delay = 1000) => {
  try {
    const result = await parser.parseURL(url);
    const fetchShow = await FeaturedStreamingBusiness.getShowByName(
      result?.title
    );
    let details;
    if (fetchShow?.length > 0) {
      const episodeNumbers = fetchShow[0]?.episodes
        ?.sort((a, b) => a.episode_number - b.episode_number)
        ?.map((item) => item.episode_number);
      const latestEpisodes = result.items?.filter(
        (item) => !episodeNumbers.includes(item?.itunes?.episode)
      );
      const modifiedShow = {
        ...result,
        items: latestEpisodes,
      };
      if (modifiedShow?.items?.length > 0) {
        details = await modifiedObject(modifiedShow);
        await handleEpisodeImport(details);
      } else {
        console.log(`${modifiedShow?.title} currently has no new episodes!`);
      }
    } else {
      details = await modifiedObject(result);
    }
  } catch (error) {
    console.log("fetch error:", error.message);
    if (retries > 0) {
      console.log(`Retrying... (${retries} attempts left)`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      return fetchShows(url, retries - 1, delay);
    }
  }
};

const durationToSeconds = (duration) => {
  const parts = duration.split(":").map(Number);
  return parts[0] * 3600 + parts[1] * 60 + parts[2];
};

const secondsToDuration = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  return `${hours}:${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
};

const handleEpisodeImport = async (showDetails) => {
  const { show_name, show_slug, episodes } = showDetails;

  const modifiedSlug = show_slug?.includes("/")
    ? show_slug.split("/")[0]
    : show_slug;

  try {
    const showResponse = await FeaturedStreamingBusiness.getShowBySlug({
      show_slug: modifiedSlug,
    });
    const data = showResponse;
    // console.log("data", data);
    const allEpisodes = [...data[0].episodes, ...episodes].sort(
      (a, b) => b.episode_number - a.episode_number
    );

    const totalSeconds = allEpisodes.reduce(
      (acc, episode) => acc + durationToSeconds(episode.episode_duration),
      0
    );
    const totalDuration = secondsToDuration(totalSeconds);

    const { ...modifiedData } = data[0];
    const { _id, ...rest } = modifiedData?._doc;
    const updatedData = {
      ...rest,
      show_total_durations: totalDuration,
      episodes: allEpisodes,
    };
    try {
      await FeaturedStreamingBusiness.updateShowById(_id, updatedData);
      console.log(`${show_name} updated successfully`);
    } catch (err) {
      console.log("update err:", err.message);
    }
  } catch (error) {
    console.error("Error handling episode import:", error.message);
  }
};

const updateRss = async (req, res) => {
  try {
    const show = req.params.show;
    const data = req.body;

    const updatedData = await RSSbuisness.updateFeeds(show, data);

    successResponse(
      res,
      { message: "Feed updated successfully", data: updatedData },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while updating the feed", 500);
  }
};

const deleteRss = async (req, res) => {
  try {
    const show = req.params.show;
    const updatedData = await RSSbuisness.deleteFeeds(show);
    successResponse(
      res,
      { message: "Feed updated successfully", data: updatedData },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while updating the feed", 500);
  }
};

const updateShowID = async (req, res) => {
  try {
    const show = req.params.show;
    let showName = [];

    if (show?.includes(",")) {
      const showArr = show?.split(",");
      const updatedData = await Promise.all(
        showArr?.map(async (item) => {
          const findShow = await FeaturedStreamingBusiness.getShowByName(item);
          if (findShow?.length > 0) {
            const showID = findShow[0]?._id;
            const showName = findShow[0]?.show_name;
            const showPublish = findShow[0]?.show_publish_time;
            const showFrequency = findShow[0]?.update_frequency;
            // const updatedData = await Feeds.find({ show: showName });
            // if (updatedData.length > 0) {
            const modifiedPayload = {
              show_id: showID,
              show: showName,
              publish_time: showPublish,
              publish_frequency: showFrequency,
              publish_day: "1",
            };
            const updatedDoc = await RSSbuisness.updateFeeds(
              item?.replace(/^ /, ""),
              modifiedPayload
            );
            return updatedDoc;
            // } else {
            //   return {};
            // }
          } else {
            return {};
          }
        })
      );
      return successResponse(
        res,
        { message: "Feed updated successfully", data: updatedData },
        200
      );
    } else {
      const findShow = await FeaturedStreamingBusiness.getShowByName(show);
      if (findShow?.length > 0) {
        const updatedData = await Feeds.find({ show });
        if (updatedData.length > 0) {
          const modifiedPayload = {
            show_id: findShow[0]?._id,
            ...updatedData[0],
          };
          const updatedDoc = await RSSbuisness.updateFeeds(
            show,
            modifiedPayload
          );
          return successResponse(
            res,
            { message: "Feed updated successfully", data: updatedDoc },
            200
          );
        } else {
          return errorResponse(res, "No such feed found", 404);
        }
      } else {
        showName?.push(show);
        return errorResponse(res, "No such show found", 404);
      }
    }
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while updating the feed", 500);
  }
};

const fetchRss = async (req, res) => {
  try {
    const show = req.params.show;
    const data = await RSSbuisness.fetchFeeds(show);
    successResponse(
      res,
      { message: "Feed details fetched successfully", data },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the feed", 500);
  }
};

const fetchJSON = async (req, res) => {
  const string = `Sai Baba Ke Anubhav : Shraddha Aur Saburi	https://feeds.megaphone.fm/CPP2855408664
Mahabharat Ke Paatra (Characters of Epic Mahabharat Podcast in Hindi) New Episodes	https://feeds.megaphone.fm/CPP2159378344
Indian Scams (Biggest Scams In India)	https://feeds.megaphone.fm/CPP5416559731
Sanatan Soch : Science of Eternal Well Being (Spiritual Podcast)	https://feeds.megaphone.fm/CPP3175073911
Mera Shehar ( Kisse, Kahaniyaan aur Yaadein ) New Podcast	https://feeds.megaphone.fm/CPP3447507307
Thriller Stories of India (Hindi Podcast) by Audio Pitara	https://feeds.megaphone.fm/CPP5504904408
Inspiring Stories of Successful Brands (Motivational Podcast)	https://feeds.megaphone.fm/CPP3989225481
College Ke Woh Din (Audio Pitara Originals)	https://feeds.megaphone.fm/CPP5465139421
Chol Rajvansh : Uncovering the Secrets of Ancient India's Most Powerful Dynasty	https://feeds.megaphone.fm/CPP7221089607
My Life Through Indian Army and Beyond : Major Pawan Thapliyal : Real Incidents	https://feeds.megaphone.fm/CPP3846354401
Ghunghrale Baal Wali Ladki ( A Love Story)	https://feeds.megaphone.fm/CPP3077600575
Online Paise Kaise Kamaye (Hindi Podcast with Nijo Jonson)	https://feeds.megaphone.fm/CPP9090356672
Maharana Pratap	https://feeds.megaphone.fm/CPP7929022516
Gajabpur Ke Karare Kisse (Audio Drama Series) by Audio Pitara	https://feeds.megaphone.fm/CPP7848718880
Chedilal Ke Kisse (Smart Savings) Comedy Stories of India	https://feeds.megaphone.fm/CPP5009630470
Pratinidhi Kahaniyan : Ismat Chugtai	https://feeds.megaphone.fm/CPP7014215040
Pauranik Kathayen	https://feeds.megaphone.fm/CPP4074431612
Maharani Laxmibai (Rani of Jhansi)	https://feeds.megaphone.fm/CPP2271682481
Chandrakanta	https://feeds.megaphone.fm/CPP2821785234
Bhaktiyog by Swami Vivekanand	https://feeds.megaphone.fm/CPP3830792419
Prithviraj Chauhan	https://feeds.megaphone.fm/CPP7953392873
Meri Kahaniyan with Babita Patnaik	https://feeds.megaphone.fm/CPP4670373480
Chanakya Neeti (Sutra Sahit)	https://feeds.megaphone.fm/CPP2332226300
Datta by Sarat Chandra Chattopadhyay	https://feeds.megaphone.fm/CPP6153511265
Bhaktmaal with Arvind Chaudhary : Bhagwaan aur Bhakt :  भगवान और भक्तों की कहानियाँ	https://feeds.megaphone.fm/CPP5022315416
Chandragupt Maurya ki Kahani by Jaishankar Prasad : History Podcast	https://feeds.megaphone.fm/CPP4623183053
Natta Datta No Ambarica Parvas | નાથા દેથા નો અંબરીકા પર્વસ | Gujrati Comedy Podcast	https://feeds.megaphone.fm/CPP7402580430
Hun Aa Paar Tu Pele Paar | તું બીજી બાજુ, હું બીજી બાજુ | Love Story | Gujarati Podcast	https://feeds.megaphone.fm/CPP1379402882
Horror Nights With Amit Deondi : Hindi Horror Stories every Friday	https://feeds.megaphone.fm/CPP4164107581
Rabindranath Tagore Ki Kahaniyan (रबीन्द्रनाथ टैगोर की कहानियां)	https://feeds.megaphone.fm/CPP4690181590
Skandgupt by Jai Shankar Prasad	https://feeds.megaphone.fm/CPP9874823611
Bojh	https://feeds.megaphone.fm/CPP4915509549
Sarvshreshth Kahaniya By Jai Shankar Prasad	https://feeds.megaphone.fm/CPP3324313845
Animal Farm	https://feeds.megaphone.fm/CPP1311233562
Sindhi Sanskriti with Tamana and Meena : Sindhi Samaj Podcast	https://feeds.megaphone.fm/CPP4331909468
Gyanyog By Swami Vivekanand	https://feeds.megaphone.fm/CPP5470757660
Rahasyamayi Kahaniya	https://feeds.megaphone.fm/CPP9071516146
Saawan Barse Dil Tarse : Monsoon Love Stories : Romantic Stories	https://feeds.megaphone.fm/CPP5301781065
25 Sarvshreshth Kahaniyan (Hindi Audiobook) by Manto (25 Selective Stories of Saadat Hasan Manto)	https://feeds.megaphone.fm/CPP1410196518
Complete Panchatantra : Pehla Tantra (Mitrabhed)	https://feeds.megaphone.fm/CPP8032731447
School Days Stories with Simran	https://feeds.megaphone.fm/CPP1064260103
Supernatural Stories with Suprabha	https://feeds.megaphone.fm/CPP3709485081
Grihdah by Sarat Chandra Chattopadhyay	https://feeds.megaphone.fm/CPP7146314384
Brahman Ki Beti	https://feeds.megaphone.fm/CPP9106514359
Sampoorn Panchatantra : Dusra Tantra : (Mitra Samprapti)	https://feeds.megaphone.fm/CPP4210121632
Gotyachi Goshta (गोट्याची गोष्ट)	https://feeds.megaphone.fm/CPP6784102397
Chhatrapati Shivaji Maharajanche Kille (छत्रपती शिवाजी महाराजांचे किल्ले)	https://feeds.megaphone.fm/CPP8283555573
Varditale Mahanayak : Mumbai Heroes : True Stories of Police Officers	https://feeds.megaphone.fm/CPP2479153414
Story of Guru Govind Singh Ji (ਗੁਰੂ ਗੋਵਿੰਦ ਸਿੰਘ) Punjabi Audio Book	https://feeds.megaphone.fm/CPP6345797808
Heer : ਹੀਰ : Punjabi Love Story Podcast	https://feeds.megaphone.fm/CPP5139674375
Dynasty Of Punjab | ਪੰਜਾਬ ਦਾ ਰਾਜਵੰਸ਼	https://feeds.megaphone.fm/CPP9451971399
Hamar Maati (Mahaan Logo ki Kahaani) | हमार माटी (महान लोगो की कहानी) 	https://feeds.megaphone.fm/CPP4007568629
পতিতার পত্র (Patitar Patra)	https://feeds.megaphone.fm/CPP6694384068
গল্প শেষের রাত্রি (Shesher Ratri)	https://feeds.megaphone.fm/CPP5725868903
राजू काका आणि बंड्या (Raju Kaka Aani Bandya)	https://feeds.megaphone.fm/CPP7421388592
तो स्वाश प्रेमाचा (Toh Swash Premacha)	https://feeds.megaphone.fm/CPP5579023169
Happiness with Satinder	https://feeds.megaphone.fm/CPP9105539364
Just Jagriti	https://feeds.megaphone.fm/CPP7416173454
Mere Humsafar With RJ Nidhi	https://feeds.megaphone.fm/CPP4365249416
Rahasya Ki Raat With Akriti	https://feeds.megaphone.fm/CPP3509889900
Navratron Ke Nau Din Ka Path	https://feeds.megaphone.fm/CPP6026275230
Vrat Kathayein	https://feeds.megaphone.fm/CPP4189066937
Jaishankar Prasad Ki Kahaniyan With Karan Sharma	https://feeds.megaphone.fm/CPP8604505241
গল্পের শেষে (Golper Sheshe)	https://feeds.megaphone.fm/CPP3289896805
Azadi ke Deewane: Unveiling India's Heroes by Manni Sharma	https://feeds.megaphone.fm/CPP1082424221
Adhyatmik Kathayein	https://feeds.megaphone.fm/CPP7048171517
तुझ्या पिरतीत जीव माझा गुुंतला (Tujhya Pritit Jeev Majha Guntla)	https://feeds.megaphone.fm/CPP6546431683
Karm Yog by Swami Vivekananda	https://feeds.megaphone.fm/CPP6263229213
It’s Complicated (Kahani Teri Meri)	https://feeds.megaphone.fm/CPP8243405568
Paltu Babu Road	https://feeds.megaphone.fm/CPP3051386695
ਦਾਸਤਾਨ ਏ ਜ਼ਿੰਦਗੀ (DASTAN-E-ZINDAGI)	https://feeds.megaphone.fm/CPP9267065520
Bedtime Stories for Kids in Hindi	https://feeds.megaphone.fm/CPP5061475365
शेजारी शेजारी (Sejari Sejari)	https://feeds.megaphone.fm/CPP5453718033
Panchatantra : Tisra tantra (Kakolukiyam)	https://feeds.megaphone.fm/CPP5115786377
मंदार अणि मदिरा (Mandar Aani Madira)	https://feeds.megaphone.fm/CPP3101195480
Kahaniyo ka Galiyara with Nishant	https://feeds.megaphone.fm/CPP4937118530
Global Crime Chronicles: 1990s Unearthed	https://feeds.megaphone.fm/CPP9911321227
Devdas	https://feeds.megaphone.fm/CPP1475252743
भईया…. दिल्ली रहअ तारे (Bhaiya Delhi Raha Taare)	https://feeds.megaphone.fm/CPP5287021351
Nourishing Conversations with Nadir Gorimar	https://feeds.megaphone.fm/CPP5059071649
Chandranath	https://feeds.megaphone.fm/CPP5668117938
Panchatantra : Chautha Tantra (Labdhpranash)	https://feeds.megaphone.fm/CPP2913360808
Path ke Davedar By Sharatchandra Chattopadhyay	https://feeds.megaphone.fm/CPP1875018244
Ajatshatru by Jaishankar Prasad	https://feeds.megaphone.fm/CPP1255254466
Modern Nari with Ranjana Mishra	https://feeds.megaphone.fm/CPP2372288399
Tech Talk with Harshit	https://feeds.megaphone.fm/CPP5814284673
Devangana	https://feeds.megaphone.fm/CPP9722386528
મન ને જાણો.. જીવન માણો with Henal Mehta	https://feeds.megaphone.fm/CPP7058471555
Panchatantra: Panchwa Tantra (Aparikshitkarakam)	https://feeds.megaphone.fm/CPP3329462914
माणसांच्या कथा राहुल पिंगळे सोबत (Mansanchya Katha with Rahul Pingle)	https://feeds.megaphone.fm/CPP8866406833
काळयात्रा महाराष्ट्राच्या इतिहासाचा ! (Kaalyatra - Maharashtracha Itihas)	https://feeds.megaphone.fm/CPP3781951595
Vishnu Puran	https://feeds.megaphone.fm/CPP3652694558
Hollywood Superstars	https://feeds.megaphone.fm/CPP5934270779
Veeran Khandhar	https://feeds.megaphone.fm/CPP7262908636
চিকিৎসা সঙ্কট (Chikitsa Sankat)	https://feeds.megaphone.fm/CPP8450861749
Kankal by Jaishankar Prasad	https://feeds.megaphone.fm/CPP2090335110
Spiritual Harmony with Rishu Verma	https://feeds.megaphone.fm/CPP1718751019
Charitraheen with Sharatchandra Chattopadhyay	https://feeds.megaphone.fm/CPP4309517704
Vaimaniya: Vampires Ki Duniya (Season 01)	https://feeds.megaphone.fm/CPP3477386841
Hamar Bhauji (हमार भौजी)	https://feeds.megaphone.fm/CPP3129605914
Boost Your Career Podcast	https://feeds.megaphone.fm/CPP4684570064
The Manisha Movement	https://feeds.megaphone.fm/CPP5688954785
मराठी साहित्य (Marathi Sahitya)	https://feeds.megaphone.fm/CPP4474175020
Toffee With Charan	https://feeds.megaphone.fm/CPP3268060501
Fufa Ji Batai Na Ka Hal Ba	https://feeds.megaphone.fm/CPP1695528517
Kabila	https://feeds.megaphone.fm/CPP4133155655
Mata Vaishno Devi Ki Sampurn Kahani	https://feeds.megaphone.fm/CPP5486419407
Mrinalini	https://feeds.megaphone.fm/CPP9232859586
Devi Chaudhurani	https://feeds.megaphone.fm/CPP6333030094
Divine Talks with Kashish	https://feeds.megaphone.fm/CPP2772402492
Ramayan ke Paatra	https://feeds.megaphone.fm/CPP2803377399
Narendra Modi - The Man Behind New India	https://feeds.megaphone.fm/CPP5126185044
Heal with Kritika	https://feeds.megaphone.fm/CPP9668421913
Haunting Echoes with Kasim Ansari	https://feeds.megaphone.fm/CPP8732148431
বিশ্বাসঘাতক (Biswasghatak)	https://feeds.megaphone.fm/CPP7516861059
झगड़ा – घर घर के कहानी  (Jhagda - Ghar Ghar Ke Kahaani)	https://feeds.megaphone.fm/CPP1155041253
Daily Talks With Reshma	https://feeds.megaphone.fm/CPP1209839569
Raj Yog	https://feeds.megaphone.fm/CPP1578012247
Anandmath	https://feeds.megaphone.fm/CPP9445906913
Chhatrapati Shivaji Maharaj ka Ithihaas	https://feeds.megaphone.fm/CPP7554957345
Dating Dystopia with Sandip & Jimil	https://feeds.megaphone.fm/CPP9383778411
Crush to Love Angles	https://feeds.megaphone.fm/CPP8361551281
Karbala Natak by Munshi Premchand	https://feeds.megaphone.fm/CPP6106164080
Mohabbat ki Barsate with Shabnoor	https://feeds.megaphone.fm/CPP4594527070
Ek Yogi: Jisne Badla U.P ka Chehra	https://feeds.megaphone.fm/CPP5508425235
Jheel Ki Parchai	https://feeds.megaphone.fm/CPP5353925406
इतिहास की छवी with Rahi	https://feeds.megaphone.fm/CPP2292995161
Yakshini - A Horror Audio Film by Audio Pitara	https://feeds.megaphone.fm/CPP5125708588
Between the Pages with Divya	https://feeds.megaphone.fm/CPP2936277942
Teri Meri कहानी with Raahi	https://feeds.megaphone.fm/CPP5240067703
Knowing the Unknown: Unusual Festivals of India	https://feeds.megaphone.fm/CPP9129556089
Unfiltered with Kanika	https://feeds.megaphone.fm/CPP8960664934
Shiv aur Sati Ek Amar Prem Gatha	https://feeds.megaphone.fm/CPP3631544609
The Healing Medicine Within by Krishna & Medha	https://feeds.megaphone.fm/CPP1318893426
Parikrama by Arun Kumar Verma	https://feeds.megaphone.fm/CPP2487373379
Chudail - A Horror Audio Short Film | Audio Pitara Originals	https://feeds.megaphone.fm/CPP8671621877
Khalistan (ਖਾਲਿਸਤਾਨ)	https://feeds.megaphone.fm/CPP9509655971
Horror Files With Praveen	https://feeds.megaphone.fm/CPP6426848859
Dil se Dil tak with Khushi	https://feeds.megaphone.fm/CPP2482304660
Maila Aanchal by Phanishwar Nath Renu	https://feeds.megaphone.fm/CPP7912738832
Suno Cinema with Pravin & Baatoonii	https://feeds.megaphone.fm/CPP1283678592
Maharaja Ranjit Singh and Kohinoor Diamond	https://feeds.megaphone.fm/CPP7012827418
Vasco Town	https://feeds.megaphone.fm/CPP7811470977
Tolstoy ki Kahaniyan With Krishna Upadhyay	https://feeds.megaphone.fm/CPP7925664218
Bedtime Stories for Kids in Hindi	https://feeds.megaphone.fm/CPP5061475365
Indian Crime Beat	https://feeds.megaphone.fm/CPP2641256232
Bharat ki Parchin Kahaniya (Historical Stories of India)	https://feeds.megaphone.fm/CPP5581863961
Horror Stories with Shanti	https://feeds.megaphone.fm/CPP9496670964
Sleep Soundscapes: Relaxing Music and Nature Sounds	https://feeds.megaphone.fm/CPP7957842121
Baby Sleep MusicBaby Sleep Music: Soothing Lullabies & Gentle Sounds	https://feeds.megaphone.fm/CPP4422390406
Spirituality Talk with Kaur Sukhi	https://feeds.megaphone.fm/CPP4874940058
Binaural Beats for Body, Mind and Soul	https://feeds.megaphone.fm/CPP6402313031
Shiv Puran	https://feeds.megaphone.fm/CPP3663834427
Grimms' Fairy Tales	https://feeds.megaphone.fm/CPP3085892762
The Legend of Swords	https://feeds.megaphone.fm/CPP3106288617
Father's Bedtime Stories Audio Book (English)	https://feeds.megaphone.fm/CPP9326961887
The Princess and the Goblin	https://feeds.megaphone.fm/CPP2571643560
Tales of india	https://feeds.megaphone.fm/CPP6904599830
Where the mind wanders with Nehal	https://feeds.megaphone.fm/CPP7876437892
Third Class in Indian Railways	https://feeds.megaphone.fm/CPP4028331787
Woman in black	https://feeds.megaphone.fm/CPP9902381481
Our Little Korean Cousin	https://feeds.megaphone.fm/CPP4380762106
Indian Ghost stories	https://feeds.megaphone.fm/CPP4410353398
The Life and Adventures of Santa Claus 	https://feeds.megaphone.fm/CPP8896455287
The Little Lame Prince and his Travelling Cloak	https://feeds.megaphone.fm/CPP8362381194`;
  const stringArr = string?.split("https");
  const arr = stringArr
    ?.map((item) => item?.replace("\t", "")?.split("\n"))
    .flat();
  const copyArr = arr
    ?.map((item) => item?.replace("\t", "")?.split("\n"))
    .flat();
  const showArr = copyArr?.map((info) => {
    return info?.includes("://") ? info?.replace("://", "https://") : info;
  });

  const parsedArr = showArr.reduce((acc, item, index, array) => {
    if (index % 2 === 0) {
      const url = array[index + 1];
      const fixedUrl = url;
      acc.push({ show: item, url: fixedUrl });
    }
    return acc;
  }, []);

  const resData = await Promise.all(
    parsedArr?.map(async (item) => {
      const payload = {
        publish_day: "",
        publish_time: "",
        publish_month: "",
        publish_frequency: "",
        feed_url: item?.url,
      };
      const response = await updateFeed(item?.show, payload);
      return response;
    })
  );

  successResponse(
    res,
    { message: "JSON updated successfully", data: resData },
    200
  );
};

// updateSchedule();
// setInterval(updateSchedule, 60 * 1000);
// cron.schedule("* * * * *", updateSchedule);

module.exports = {
  getRssByID,
  updateRss,
  deleteRss,
  updateShowID,
  fetchRss,
  fetchJSON,
};
