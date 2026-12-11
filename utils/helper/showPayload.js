const AWS = require("aws-sdk");
const { Readable } = require("stream");
const ffmpeg = require("fluent-ffmpeg");
const { parseBufferMetadata } = require("audio-metadata");
const mm = require("music-metadata");
const cluster = require("cluster");
const os = require("os");
const axios = require("axios");
const mp3Duration = require("mp3-duration");
const { Upload } = require("@aws-sdk/lib-storage");
const PromiseQueue = require("promise-queue");
const { handleAddMedia } = require("./handleMedia");
require("dotenv").config();
// Create a promise queue with a concurrency limit
const queue = new PromiseQueue();
queue.add = PromiseQueue.prototype.add;

AWS.config.update({
  accessKeyId: process.env.BUCKET_KEY,
  secretAccessKey: process.env.BUCKET_SECRET_ACCESS_KEY,
  region: process.env.BUCKET_REGION,
});

const s3 = new AWS.S3();

const generateEpisodeSlug = (title) => {
  const cleanedTitle = title?.replace(/[^\w\s]/gi, "").toLowerCase();
  const slug = cleanedTitle?.replace(/\s+/g, "-");
  return slug;
};

const parseDuration = (durationString) => {
  const durationInSeconds = parseInt(durationString, 10);
  const hours = Math.floor(durationInSeconds / 3600);
  const minutes = Math.floor((durationInSeconds % 3600) / 60);
  const seconds = durationInSeconds % 60;

  const formattedHours = String(hours).padStart(2, "0");
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");
  // const updatedTime = formattedHours == "00" ? `${formattedMinutes} Mins:${formattedSeconds} Secs` : `${formattedHours} Hours:${formattedMinutes} Mins:${formattedSeconds} Secs`
  return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
};

const convertDurationToSeconds = (duration) => {
  const [hours, minutes, seconds] = duration
    .split(":")
    .map((item) => parseInt(item.replace("Hrs", "")));
  return hours * 3600 + minutes * 60 + seconds;
};

const convertSecondsToDuration = (totalSeconds) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);

  return `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
};

const showTotalDuration = (episodes) => {
  const totalDurationInSeconds = episodes?.reduce((total, item) => {
    const episodeDurationString = item?.itunes?.duration || "00:00:00";
    const parsedDuration = parseDuration(episodeDurationString);
    const episodeDurationInSeconds = convertDurationToSeconds(parsedDuration);
    return total + episodeDurationInSeconds;
  }, 0);
  const totalDurations = convertSecondsToDuration(totalDurationInSeconds);
  return totalDurations;
};

// const handleAudioFileChange = async (audio, type, slug) => {
//     try {
//         const modifiedAudio = audio?.split('?')[0];

//         const audioBlob = await fetch(modifiedAudio).then((r) => r.blob());
//         const arrayBuffer = await audioBlob.arrayBuffer();
//         const buffer = Buffer.from(new Uint8Array(arrayBuffer));

//         const metadata = await mm.parseBuffer(buffer, { duration: true });
//         const durationInSeconds = metadata.format.duration || 0;

//         const hours = Math.floor(durationInSeconds / 3600)
//             .toString()
//             .padStart(2, '0');
//         const minutes = Math.floor((durationInSeconds % 3600) / 60)
//             .toString()
//             .padStart(2, '0');
//         const seconds = Math.floor(durationInSeconds % 60)
//             .toString()
//             .padStart(2, '0');

//         const formattedDuration = `${hours}:${minutes}:${seconds}`;

//         const uploadParams = {
//             Bucket: "audiopitara",
//             Key: `${type}_${Date.now()}`,
//             Body: buffer,
//         };

//         const fileData = await s3.upload(uploadParams).promise();

//         const returnedFile = {
//             location: fileData.Location,
//             duration: formattedDuration,
//         };

//         return returnedFile;
//     } catch (err) {
//         console.error('Error uploading file:', err);
//     }
// };

const getMP3DurationFromURL = async (mp3URL) => {
  try {
    // Fetch the MP3 file from the URL
    const response = await axios.get(mp3URL, { responseType: "arraybuffer" });

    // Extract duration from the buffer
    const duration = await getMP3DurationFromBuffer(response.data);
    return formatDuration(duration);
  } catch (error) {
    console.error("Error fetching MP3 file:", error);
    throw error;
  }
};

// Function to get duration from MP3 buffer
const getMP3DurationFromBuffer = (buffer) => {
  return new Promise((resolve, reject) => {
    mp3Duration(buffer, (err, duration) => {
      if (err) {
        reject(err);
      } else {
        // Duration is in seconds
        resolve(duration);
      }
    });
  });
};

// Function to format duration as 00:00:00
const formatDuration = (duration) => {
  const hours = Math.floor(duration / 3600);
  const minutes = Math.floor((duration % 3600) / 60);
  const seconds = Math.floor(duration % 60);
  return `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
};

function formatTime(timeString) {
  const [hours, minutes, secondsWithMillis] = timeString.split(":");
  const [seconds, millis] = secondsWithMillis.split(".");

  // Ensure all parts are two digits
  const formattedHours = hours.padStart(2, "0");
  let formattedMinutes = minutes.padStart(2, "0");

  // Round seconds if milliseconds are equal to or greater than 0.9
  let formattedSeconds = parseInt(seconds, 10);
  // console.log("formattedHours", formattedHours == "00");
  // console.log(
  //   "formattedMinutes",
  //   typeof formattedMinutes,
  //   formattedMinutes <= "06" &&
  //   parseInt(millis?.toString()?.substring(0, 4)) <= 2050,
  //   formattedMinutes,
  //   "milis",
  //   millis?.toString()?.substring(0, 4)
  // );
  // console.log("millis", millis);
  // console.log("formattedSecs", formattedSeconds);
  if (formattedHours == "00") {
    if (
      formattedMinutes < "04" &&
      formattedMinutes !== "01" &&
      formattedMinutes !== "02" &&
      parseInt(millis?.toString()?.substring(0, 4)) <= 1040
    ) {
      // if (millis && parseInt(millis?.toString()?.substring(0, 4)) <= 2660) {
      formattedSeconds -= 1;
      // } else if (
      //   millis &&
      //   parseInt(millis?.toString()?.substring(0, 4)) >= 9700
      // ) {
      //   formattedSeconds += 1;
      // }
    } else if (
      millis &&
      parseInt(millis?.toString()?.substring(0, 4)) >=
        (formattedMinutes <= "04"
          ? 9800
          : formattedMinutes >= 25 && formattedMinutes <= 30
          ? 8000
          : formattedMinutes <= 50 && formattedMinutes >= 40
          ? 7000
          : formattedMinutes <= 18 && formattedMinutes >= 10
          ? 9300
          : 9800)
    ) {
      formattedSeconds += 1;
    }
  } else {
    if (millis && parseInt(millis?.toString()?.substring(0, 2)) >= 50) {
      formattedSeconds += 2;
    }
  }

  if (formattedSeconds === 60) {
    formattedSeconds = 0;
    formattedMinutes = (parseInt(formattedMinutes, 10) + 1)
      .toString()
      .padStart(2, "0");
  }

  // console.log("updated secs", formattedSeconds);

  formattedSeconds = formattedSeconds.toString().padStart(2, "0");

  // console.log("updated formatted seconds", formattedSeconds);

  // console.log("formattedHours", typeof (formattedHours));

  let updatedSeconds;

  // if (formattedHours !== "00") {
  //     if (formattedSeconds?.split("")[0] == "0") {
  //         const secArr = formattedSeconds?.split("");
  //         console.log("secArr", secArr);
  //         const secAdd = parseInt(secArr[1]) + 1;
  //         secArr.pop();
  //         secArr.push(secAdd);
  //         console.log("After secArr", secArr);
  //         updatedSeconds = secArr?.join("");
  //         console.log("updatedSeconds", updatedSeconds);
  //     } else {
  //         updatedSeconds = parseInt(formattedSeconds) + 1;
  //     }
  // }

  return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
}

const handleAudioFileChange = async (audio, type, slug) => {
  try {
    const newDuration = await getMP3DurationFromURL(audio);
    const modifiedAudio = audio?.split("?")[0];

    const audioBlob = await fetch(modifiedAudio).then((r) => r.blob());

    // const timeoutDuration = 60000;

    // const timeoutPromise = new Promise((_, reject) => {
    //     setTimeout(() => reject(new Error(`Audio fetch timed out of ${slug}`)), timeoutDuration);
    // });

    // const audioBlob = await Promise.race([
    //     fetch(modifiedAudio).then((r) => r.blob()),
    //     timeoutPromise,
    // ]);

    // if (audioBlob instanceof Error) {
    //     console.log('Audio fetch timed out. Skipping file.');
    //     return null;
    // }

    const arrayBuffer = await audioBlob.arrayBuffer();
    const buffer = Buffer.from(new Uint8Array(arrayBuffer));

    const metadata = await mm.parseBuffer(buffer, { duration: true });
    const durationInSeconds = metadata.format.duration || 0;

    const hours = Math.floor(durationInSeconds / 3600)
      .toString()
      .padStart(2, "0");
    const minutes = Math.floor((durationInSeconds % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const seconds = durationInSeconds % (60).toString().padStart(2, "0");

    // if (minutes >= 50) {
    //   console.log("File duration exceeds 1 hour. Skipping upload.");
    //   return;
    // }

    // const updatedSeconds = hours !== "00" && seconds?.split("")[0] == "0" ? parseInt(seconds?.split("")[1]) + 1 : seconds

    const formattedDuration = `${hours}:${minutes}:${seconds}`;

    // console.log("formattedDuration", formattedDuration);

    const updatedDuration = formatTime(formattedDuration);

    // console.log("updatedDuration", updatedDuration);

    const uploadParams = {
      Bucket: "audiopitara",
      Key: `${type}_${Date.now()}`,
      // ContentType: file.type,
      Body: buffer,
    };

    // Upload file to S3 parallelly in chunks
    const uploadParallel = new Upload({
      client: s3,
      queueSize: 4,
      partSize: 5542880,
      leavePartsOnError: false,
      params: uploadParams,
    });

    // Progress tracking
    uploadParallel.on("httpUploadProgress", (progress) => {
      console.log(progress);
    });

    const fileData = await s3.upload(uploadParams).promise();
    // await handleAddMedia(fileData.Location);
    const returnedFile = {
      location: fileData.Location,
      duration: newDuration,
    };
    return returnedFile;
  } catch (err) {
    console.error("Error uploading file:", err);
  }
};

// const handleFileChange = async (imageUrl, banner) => {
//   try {
//     const imageResponse = await fetch(imageUrl);
//     const arrayBuffer = await imageResponse.arrayBuffer();
//     const buffer = Buffer.from(new Uint8Array(arrayBuffer));

//     const fileType = imageResponse.headers.get("content-type").split("/")[1];
//     const uploadParams = {
//       Bucket: "audiopitara",
//       Key: `${banner}_${Date.now()}.${fileType}`,
//       Body: buffer,
//     };

//     const uploadResult = await s3.upload(uploadParams).promise();
//     // await handleAddMedia(uploadResult.Location);
//     return uploadResult.Location;
//   } catch (error) {
//     console.error("Error uploading image:", error);
//   }
// };

const handleFileChange = async (imageUrl, banner, retryCount = 3) => {
  try {
    const imageResponse = await fetch(imageUrl);
    console.log("imageRes", imageUrl);
    if (!imageResponse.ok) {
      throw new Error(
        `Failed to fetch image: ${imageResponse.status} ${imageResponse.statusText}`
      );
    }

    const arrayBuffer = await imageResponse.arrayBuffer();
    const buffer = Buffer.from(new Uint8Array(arrayBuffer));

    const contentType = imageResponse.headers.get("content-type");
    const fileType = imageResponse.headers.get("content-type").split("/")[1];
    const uploadParams = {
      Bucket: "audiopitara",
      Key: `${banner}_${Date.now()}.${fileType}`,
      Body: buffer,
      ContentType: contentType,
    };

    const uploadResult = await s3.upload(uploadParams).promise();
    await handleAddMedia(uploadResult.Location);
    return uploadResult.Location;
  } catch (error) {
    console.error("Error uploading image:", error);

    if (retryCount > 0) {
      console.log(`Retrying upload (${retryCount} attempts remaining)...`);
      return handleFileChange(imageUrl, banner, retryCount - 1);
    }

    throw error;
  }
};

async function convertToUppercase(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const extractCategories = async (categoryNode, parentCategory) => {
  const itunesCategories = [];
  if (categoryNode && categoryNode.length > 0) {
    const subCategories = [];
    await Promise.all(
      categoryNode.map(async (category) => {
        const mainCategoryText = category["$"]?.text;
        const subCategoryText =
          category?.["itunes:category"] !== undefined
            ? category?.["itunes:category"][0]?.["$"]?.text
            : "";
        const updatedMainCat = await convertToUppercase(mainCategoryText);
        const updatedSubCat = await convertToUppercase(subCategoryText);
        const payload = {
          category_name: updatedMainCat,
          category_slug: updatedMainCat?.toLowerCase(),
          category_description: " ",
          category_image: " ",
          category_icon: " ",
          category_banner: " ",
          category_color: " ",
          sub_category:
            updatedSubCat !== ""
              ? [
                  {
                    sub_category_name: updatedSubCat,
                    sub_category_description: updatedSubCat?.toLowerCase(),
                    sub_category_slug: " ",
                    sub_category_image: " ",
                    sub_category_icon: " ",
                    sub_category_banner: " ",
                  },
                ]
              : [],
        };
        try {
          const response = await fetch(
            `https://server.audiopitara.com/api/showcategory`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(payload),
            }
          );

          const resData = await response.json();
          if (resData.status === false && resData.statusCode === 500) {
          } else {
            const storedCategory = resData.result?.status
              ? resData.data?._id
              : resData.result?.details?._id;
            itunesCategories.push(storedCategory);
            return [...itunesCategories];
          }
        } catch (error) {
          console.error(error);
        }
      })
    );
    return itunesCategories;
  }
};

async function transformObject(originalObject) {
  try {
    // console.log("originalObject >>>>>>>>>>>>>>>>>>>>>>>>>", originalObject);
    let episodeArr = [];
    if (Array.isArray(originalObject[0]?.item)) {
      episodeArr = originalObject[0]?.item || [];
    } else {
      episodeArr.push(originalObject[0]?.item);
    }
    const showImg = await handleFileChange(originalObject[0]?.image[0]?.url[0]);
    // const parseDate = (dateString) => {
    //     const dateObject = new Date(dateString);
    //     return {
    //         year: dateObject.getFullYear(),
    //         month: dateObject.getMonth() + 1,
    //         day: dateObject.getDate(),
    //         hours: dateObject.getHours(),
    //         minutes: dateObject.getMinutes(),
    //         seconds: dateObject.getSeconds(),
    //     };
    // };
    const parseDate = (dateString) => {
      const dateObject = new Date(dateString);

      const gmtDateObject = new Date(
        dateObject.toLocaleString("en-US", { timeZone: "IST" })
      );

      const hours = gmtDateObject.getHours();
      const minutes = gmtDateObject.getMinutes();
      const seconds = gmtDateObject.getSeconds();

      const ampm = hours >= 12 ? "PM" : "AM";
      const formattedHours = hours % 12 || 12;
      const formattedMinutes = minutes.toString().padStart(2, "0");
      const formattedSeconds = seconds.toString().padStart(2, "0");

      return {
        year: gmtDateObject.getFullYear(),
        month: gmtDateObject.getMonth() + 1,
        day: gmtDateObject.getDate(),
        hours: formattedHours,
        minutes: formattedMinutes,
        seconds: formattedSeconds,
        ampm: ampm,
      };
    };
    const cat = await extractCategories(originalObject[0]["itunes:category"]);
    const show_language =
      originalObject[0]?.language[0] && originalObject[0]?.language[0] == "hi"
        ? "Hindi"
        : originalObject[0]?.language[0] == "en"
        ? "English"
        : originalObject[0]?.language[0] == "mr"
        ? "Marathi "
        : originalObject[0]?.language[0] == "gu"
        ? "Gujarati"
        : originalObject[0]?.language[0] == "bh"
        ? "Bhojpuri"
        : originalObject[0]?.language[0] == "pa"
        ? "Punjabi"
        : originalObject[0]?.language[0] == "bn"
        ? "Bengali"
        : "";
    const updatedCredits = originalObject[0]?.description[0]
      ? originalObject[0]?.description[0]?.match(/Credits - (.+)$/)
      : " ";
    const showCredit = updatedCredits ? updatedCredits[1] : " ";
    let rssUrl;
    if (originalObject[0]?.link !== undefined) {
      const parsedUrl = new URL(originalObject[0]?.link[0]);
      const pathWithoutBase = parsedUrl.pathname.replace("/shows/", "");
      rssUrl = pathWithoutBase.endsWith("/")
        ? pathWithoutBase.slice(0, -1)
        : pathWithoutBase;
    } else {
      rssUrl = generateEpisodeSlug(originalObject[0]?.title[0]);
    }
    const episodeWithNumber1 = episodeArr?.find((episode) =>
      episode["itunes:episode"] !== undefined
        ? episode["itunes:episode"][0] == 1
        : false
    );
    const publishDateForNumber1 = episodeWithNumber1
      ? episodeWithNumber1.isoDate[0]
      : null;
    const parsedShowPubDate = parseDate(publishDateForNumber1 || "");
    // const trailerAudio = await handleAudioFileChange(
    //   episodeArr[0]?.enclosure[0]?.["$"]?.url,
    //   "trailer audio",
    //   rssUrl
    // );
    const trailerAudio = await queue.add(async () => {
      return handleAudioFileChange(
        episodeArr[0]?.enclosure[0]?.["$"]?.url,
        "trailer audio",
        rssUrl
      );
    });
    const transformedObject = {
      show_name: originalObject[0]?.title[0] || " ",
      show_slug: rssUrl,
      show_subtitle: originalObject[0]?.description[0] || " ",
      show_description: originalObject[0]?.description[0] || " ",
      // "show_type": originalObject['itunes:type'][0] || " ",
      show_type: "Audio Book" || " ",
      update_frequency: "Not Set Schedule",
      show_banner:
        (await handleFileChange(
          originalObject[0]?.image[0]?.url[0],
          "show_banner"
        )) || " ",
      total_listens: "0",
      show_total_durations: showTotalDuration(episodeArr),
      trailer_audio: trailerAudio?.location || " ",
      show_language: show_language || " ",
      show_image:
        (await handleFileChange(
          originalObject[0]?.image[0]?.url[0],
          "show_image"
        )) || " ",
      show_author: originalObject[0]["itunes:author"][0] || " ",
      show_writer: " ",
      show_narrator: " ",
      show_podcaster: " ",
      show_artist: [],
      show_access_type: "Public",
      show_publish_date:
        parsedShowPubDate.year +
          "-" +
          parsedShowPubDate.month +
          "-" +
          parsedShowPubDate.day || " ",
      show_publish_time:
        `${parsedShowPubDate.hours}:${parsedShowPubDate.minutes} ${parsedShowPubDate.ampm}` ||
        " ",
      show_rss_slug: rssUrl || " ",
      show_credits: showCredit,
      show_tags: [],
      category_id: cat,
      show_comingsoon_image: " ",
      is_favourite: false,
      is_published: "0",
      episodes:
        (
          await Promise.all(
            episodeArr.map(async (item) => {
              const episodeTitle = item?.title[0] || " ";
              const episodeSlug = generateEpisodeSlug(episodeTitle);
              const parsedDate = parseDate(item?.isoDate[0] || "");
              // const audio =
              //   (await handleAudioFileChange(
              //     item?.enclosure[0]?.["$"]?.url,
              //     "episode_audio",
              //     episodeSlug
              //   )) || "";
              const audio = await queue.add(async () => {
                return handleAudioFileChange(
                  item?.enclosure[0]?.["$"]?.url,
                  "episode_audio",
                  episodeSlug
                );
              });
              const episodeAudio = audio?.location;
              const episodeDuration = audio?.duration;
              return {
                episode_name: episodeTitle,
                episode_slug: episodeSlug,
                episode_description: item?.description[0] || " ",
                episode_type: "normal",
                episode_image:
                  (await handleFileChange(
                    item["itunes:image"] &&
                      item["itunes:image"][0] &&
                      item["itunes:image"][0]["$"] &&
                      item["itunes:image"][0]["$"].href
                      ? item["itunes:image"][0].$.href
                      : originalObject[0]?.image[0]?.url[0],
                    "ep_image"
                  )) || " ",
                episode_audio: episodeAudio || " ",
                episode_author: " ",
                episode_writer: " ",
                episode_narrator: " ",
                episode_podcaster: " ",
                episode_artist: [],
                episode_number:
                  item["itunes:episode"] !== undefined
                    ? item["itunes:episode"][0]
                    : "" || " ",
                episode_season: " ",
                episode_sorting: " ",
                episode_duration: episodeDuration || "00:00:00",
                left_duration: " ",
                episode_access_type: "Public",
                episode_publish_date:
                  parsedDate.year +
                  "-" +
                  parsedDate.month +
                  "-" +
                  parsedDate.day,
                episode_publish_time: `${parsedDate.hours}:${parsedDate.minutes} ${parsedDate.ampm}`,
                is_published: "1",
                // "_id": item?.guid?._cdata || " "
              };
            })
          )
        ).sort((a, b) => {
          return parseInt(b.episode_number) - parseInt(a.episode_number);
        }) || [],
    };
    return transformedObject;
  } catch (err) {
    console.log(err.message);
  }
}

const modifiedObject = async (feedObj) => {
  // try {
  let rssUrl;
  let episodeArr = [];

  if (Array.isArray(feedObj?.items)) {
    episodeArr = feedObj?.items || [];
  } else {
    episodeArr.push(feedObj?.items);
  }

  const parseDate = (dateString) => {
    const dateObject = new Date(dateString);

    const gmtDateObject = new Date(
      dateObject.toLocaleString("en-US", { timeZone: "IST" })
    );

    const hours = gmtDateObject.getHours();
    const minutes = gmtDateObject.getMinutes();
    const seconds = gmtDateObject.getSeconds();

    const ampm = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 || 12;
    const formattedMinutes = minutes.toString().padStart(2, "0");
    const formattedSeconds = seconds.toString().padStart(2, "0");

    return {
      year: gmtDateObject.getFullYear(),
      month: gmtDateObject.getMonth() + 1,
      day: gmtDateObject.getDate(),
      hours: formattedHours,
      minutes: formattedMinutes,
      seconds: formattedSeconds,
      ampm: ampm,
    };
  };

  const cat = await extractCategories(feedObj?.categories);

  const show_language =
    feedObj?.language && feedObj?.language == "hi"
      ? "Hindi"
      : feedObj?.language == "en"
      ? "English"
      : feedObj?.language == "mr"
      ? "Marathi "
      : feedObj?.language == "gu"
      ? "Gujarati"
      : feedObj?.language == "bh"
      ? "Bhojpuri"
      : feedObj?.language == "pa"
      ? "Punjabi"
      : feedObj?.language == "bn"
      ? "Bengali"
      : "";

  const showCredit = feedObj?.itunes ? feedObj?.itunes?.author : " ";

  if (feedObj?.link !== undefined) {
    const parsedUrl = new URL(feedObj?.link);
    const pathWithoutBase = parsedUrl.pathname.replace("/shows/", "");
    rssUrl = parsedUrl.pathname?.split("/")[2];
    // rssUrl = pathWithoutBase.endsWith("/")
    //   ? pathWithoutBase.slice(0, -1)
    //   : pathWithoutBase;
  } else {
    rssUrl = generateEpisodeSlug(feedObj?.title);
  }

  const episodeWithNumber1 = episodeArr?.find(
    (episode) => episode?.itunes?.episode == 1
  );
  const publishDateForNumber1 = episodeWithNumber1
    ? episodeWithNumber1.isoDate
    : new Date();

  const parsedShowPubDate = parseDate(publishDateForNumber1 || "");

  // const trailerAudio = await queue.add(async () => {
  //   return handleAudioFileChange(
  //     episodeArr[0]?.enclosure?.url,
  //     "trailer audio",
  //     rssUrl
  //   );
  // });

  const trailerAudio = await handleAudioFileChange(
    episodeArr[0]?.enclosure?.url,
    "trailer audio",
    rssUrl
  );

  const transformedObject = {
    show_name: feedObj?.title || " ",
    show_slug: rssUrl,
    show_subtitle: feedObj?.itunes?.subtitle || " ",
    show_description: feedObj?.description || " ",
    // "show_type": originalObject['itunes:type'] || " ",
    show_type: "Audio Book" || " ",
    update_frequency: "Not Set Schedule",
    show_banner:
      (await handleFileChange(feedObj?.image?.url, "show_banner")) || " ",
    total_listens: "0",
    show_total_durations: showTotalDuration(episodeArr),
    trailer_audio: trailerAudio?.location || " ",
    show_language: show_language || " ",
    show_image:
      (await handleFileChange(feedObj?.image?.url, "show_image")) || " ",
    show_author: feedObj?.itunes?.author || " ",
    show_writer: " ",
    show_narrator: " ",
    show_podcaster: " ",
    show_artist: [],
    show_access_type: "Public",
    show_publish_date:
      parsedShowPubDate.year +
        "-" +
        parsedShowPubDate.month +
        "-" +
        parsedShowPubDate.day || " ",
    show_publish_time:
      `${parsedShowPubDate.hours}:${parsedShowPubDate.minutes} ${parsedShowPubDate.ampm}` ||
      " ",
    show_rss_slug: rssUrl || " ",
    show_credits: showCredit,
    show_tags: [],
    category_id: cat,
    show_comingsoon_image: " ",
    is_favourite: false,
    is_published: "0",
    feed_uid: feedObj?.feed_uid,
    episodes: await Promise.all(
      episodeArr.map(async (item) => {
        const episodeTitle = item?.title || " ";
        const episodeSlug = generateEpisodeSlug(episodeTitle);
        const parsedDate = parseDate(item?.isoDate || "");
        const audio =
          (await handleAudioFileChange(
            item?.enclosure?.url,
            "episode_audio",
            episodeSlug
          )) || "";
        // const audio = await queue.add(async () => {
        //   return handleAudioFileChange(
        //     item?.enclosure?.url,
        //     "episode_audio",
        //     episodeSlug
        //   );
        // });
        const episodeAudio = audio?.location;
        const episodeDuration = audio?.duration;
        return {
          episode_name: episodeTitle,
          episode_slug: episodeSlug,
          episode_description: item?.content || " ",
          episode_type: "normal",
          episode_image:
            (await handleFileChange(
              item?.itunes?.image !== undefined
                ? item?.itunes?.image
                : feedObj?.image?.url,
              "ep_image"
            )) || " ",
          episode_audio: episodeAudio || " ",
          episode_author: " ",
          episode_writer: " ",
          episode_narrator: " ",
          episode_podcaster: " ",
          episode_artist: [],
          episode_number:
            item?.itunes?.episode !== undefined
              ? item?.itunes?.episode
              : "" || " ",
          episode_season: " ",
          episode_sorting: " ",
          episode_duration: episodeDuration || "00:00:00",
          left_duration: " ",
          episode_access_type: "Public",
          episode_publish_date:
            parsedDate.year + "-" + parsedDate.month + "-" + parsedDate.day,
          episode_publish_time: `${parsedDate.hours}:${parsedDate.minutes} ${parsedDate.ampm}`,
          is_published: "1",
          // episode_uid: item?.episode_uid,
        };
      })
    ),
  };
  return transformedObject;

  // } catch (err) {
  //   console.log(err.message)
  // }
};

module.exports = { transformObject, modifiedObject };
