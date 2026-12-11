const FeaturedStreamingBusiness = require("../../business.layer/FeaturedStreaming.business");
const ShowDal = require("../../dal/FeaturedStreaming.dal");
const BannerModel = require("../../models/banner.model");
const {
  successResponse,
  errorResponse,
} = require("../../../utils/helper/response");
const Show = require("../../models/FeaturedStreaming.model");
const axios = require("axios");
const Notification = require("../../middlewares/notification.middleware");
const xml2js = require("xml2js");
const request = require("request");
let Parser = require("rss-parser");
let parser = new Parser();
const {
  transformObject,
  modifiedObject,
} = require("../../../utils/helper/showPayload");
const Feeds = require("../../models/rss.model");
const moment = require("moment");
const { cleanString } = require("../../../utils/helper/showModifier");
const fetchStructure = require("../../../utils/helper/feedStructure");
const FeaturedStreamingModel = require("../../models/FeaturedStreaming.model");
const uniquePayload = require("../../../utils/helper/uniquePayload");

const addNotifications = async (
  notification_title,
  notification_image,
  notification_message,
  device_token
) => {
  try {
    const response = await axios.post(
      "http://localhost:8000/api/notification/",
      {
        notification_title,
        notification_image,
        notification_message,
      }
    );

    if (response.status === 200) {
      console.log("Notification added");
    } else {
      throw new Error(`Failed to add Notification: ${response.data.message}`);
    }
  } catch (error) {
    // console.error('An error occurred:', error.message);
  }
};

const showEmail = async (
  email,
  showImage,
  showName,
  description,
  ep_name,
  ep_desc,
  show_link
) => {
  try {
    const response = await axios.post("http://localhost:8000/api/otp/show", {
      email,
      showImage,
      showName,
      description,
      ep_name,
      ep_desc,
      show_link,
    });

    if (response.status === 200) {
      console.log("Notification added");
    } else {
      throw new Error(`Failed to add Notification: ${response.data.message}`);
    }
  } catch (error) {
    // console.error('An error occurred:', error.message);
  }
};

const EpisodeEmail = async (
  email,
  showImage,
  showName,
  description,
  ep_name,
  ep_desc
) => {
  try {
    const response = await axios.post("http://localhost:8000/api/otp/episode", {
      email,
      showImage,
      showName,
      description,
      ep_name,
      ep_desc,
    });

    if (response.status === 200) {
      console.log("Notification added");
    } else {
      throw new Error(`Failed to add Notification: ${response.data.message}`);
    }
  } catch (error) {
    // console.error('An error occurred:', error.message);
  }
};

// Add a new show
const addShow = async (req, res) => {
  try {
    const showData = req.body;
    const show_name = showData.show_name;
    const existingShow = await Show.findOne({ show_name });

    const email = showData.user_email;
    if (existingShow) {
      if (existingShow.show_name === show_name) {
        return errorResponse(res, "Show already exists . ", 200);
      }
    }
    const episodes = showData.episodes;
    const lastEpisode = episodes[episodes.length - 1];
    const notification_title = showData.show_name;
    const notification_image = showData.show_image;
    const notification_message = showData.show_description;
    // await addNotifications(
    //   notification_title,
    //   notification_image,
    //   notification_message
    // );
    const showImage = showData.show_banner;
    const showName = showData.show_name;
    const description = showData.show_description;
    const rss = showData.show_rss_slug;
    const show_link = `https://cms.audiopitara.com/feeds/${rss}`;
    const ep_name = "N/A";
    const ep_desc = "N/A";
    // await showEmail(email, showImage, showName, description, ep_name, ep_desc, show_link);
    const registrationIds = showData.device_token;
    const updatedEps = uniquePayload(showData?.episodes || []);
    const updatedPayload = { ...showData, episodes: updatedEps };
    const newShow = await FeaturedStreamingBusiness.createShow(updatedPayload);
    const notificationPayload = {
      notification: {
        title: newShow.show_name,
        body: `New Show Added`,
        mutable_content: true,
        sound: "Tri-tone",
      },
      data: {
        url: newShow.show_image,
        dl: "",
      },
    };

    // Notification.sendGlobalNotification(registrationIds, notificationPayload);

    return successResponse(
      res,
      {
        message: "Show created successfully",
        data: newShow,
      },
      201
    );
  } catch (err) {
    console.log(err);
    return errorResponse(res, "An error occurred while creating the show", 500);
  }
};

// Update All Shows Publish Status
const allPublishedShows = async (req, res) => {
  try {
    const shows = await FeaturedStreamingBusiness.allPublishedShows();
    return successResponse(
      res,
      { message: "All shows publish status updated successfully", data: shows },
      200
    );
  } catch (err) {
    return errorResponse(
      res,
      "An error occurred while updating shows publish status",
      500
    );
  }
};

// Update All Episode Publish Status
const allEpisodePublish = async (req, res) => {
  try {
    const showId = req.params.id;
    const { episodes } = req.body;
    const shows = await FeaturedStreamingBusiness.allEpisodePublish(
      showId,
      episodes
    );
    return successResponse(
      res,
      {
        message: "All episodes publish status updated successfully",
        data: shows,
      },
      200
    );
  } catch (err) {
    console.log(err?.message);
    return errorResponse(
      res,
      "An error occurred while updating episode publish status",
      500
    );
  }
};

// View All Shows
const viewAllShows = async (req, res) => {
  try {
    const shows = await FeaturedStreamingBusiness.getAllShows();
    return successResponse(
      res,
      { message: "List of shows fetched", data: shows },
      200
    );
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching shows", 500);
  }
};

const getAllShowDetails = async (req, res) => {
  try {
    const shows = await FeaturedStreamingBusiness.getAllShowDetails();
    return successResponse(
      res,
      { message: "List of shows fetched", data: shows },
      200
    );
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching shows", 500);
  }
};

const getAllShowsdashboard = async (req, res) => {
  try {
    const shows = await ShowDal.getAllShowsdashboard();
    return successResponse(
      res,
      { message: "List of shows fetched", data: shows },
      200
    );
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching shows", 500);
  }
};

const fetchImportShows = async (req, res) => {
  try {
    request({ url: req.body.url }, async (error, response, body) => {
      if (error || response.statusCode !== 200) {
        return res.status(500).json({
          type: "error",
          message: error ? error.message : "Failed to fetch data",
        });
      }

      let details;
      const result = await parser.parseURL(req.body.url);
      const refinedItems = result.items
        ?.sort((a, b) => {
          const dateComparison = new Date(a.pubDate) - new Date(b.pubDate);
          // const dateComparison = a.guid?.localeCompare(b.guid);
          if (dateComparison !== 0) return dateComparison;
          return a.itunes?.episode - b.itunes?.episode;
        })
        ?.map((item, index) => ({
          ...item,
          itunes: {
            ...item.itunes,
            episode: (index + 1).toString(),
          },
        }));

      console.log("refinedItems", refinedItems);

      const fetchRssShow = await Feeds.findOne({ feed_url: req.body.url });
      if (fetchRssShow !== null && Object?.keys(fetchRssShow)?.length > 0) {
        const { show_id } = fetchRssShow;
        const fetchShow = await FeaturedStreamingBusiness.getShowById(show_id);

        console.log("fetchRssShow", fetchRssShow);

        const uids = fetchRssShow?.episodes?.map(
          (item) => Object?.values(item)[0]
        );

        const feedUID = refinedItems
          ?.map((item, index) => ({ ...item, index }))
          ?.filter((item) => !uids.includes(item.guid))
          ?.map((item) => ({ [item.index + 1]: item.guid }));

        const latestEpisodes = refinedItems?.filter(
          (item) => !uids?.includes(item?.guid)
        );

        const epWithUID = latestEpisodes;
        // ?.map((ep) => {
        //   const findUID = feedUID?.find(
        //     (id) => Object?.keys(id)[0] === ep?.itunes?.episode
        //   );
        //   if (findUID) {
        //     return {
        //       ...ep,
        //       episode_uid: findUID[ep?.itunes?.episode],
        //     };
        //   }
        // });

        console.log("refinedItems", refinedItems);

        const modifiedShow = {
          ...result,
          items: epWithUID,
          feed_uid: feedUID,
        };

        details = await modifiedObject(modifiedShow);
        // details = epWithUID;
      } else {
        const refinedId = refinedItems?.map((item, index) => ({
          [index + 1]: item?.guid,
        }));
        console.log("refinedItems", refinedItems);
        details = await modifiedObject({
          ...result,
          feed_uid: refinedId,
        });
      }
      res.json(details);
    });
  } catch (err) {
    console.log(err);
    return errorResponse(res, "An error occurred while fetching shows", 500);
  }
};

const rssAvailability = async (req, res) => {
  try {
    const bulkFeeds = await fetchStructure();
    const result = await Promise.all(
      bulkFeeds?.flatMap(async (item) => {
        const feeds = await Feeds.findOne({ feed_url: item?.url });
        if (!feeds) {
          return {
            feed_url: item?.url,
            show_name: item?.show,
            availability: feeds ? true : false,
          };
        }
      })
    );
    const filteredFeeds = result?.filter((feed) => feed !== undefined);
    res.json(filteredFeeds);
  } catch (err) {
    console.log(err);
    return errorResponse(res, err.message, 500);
  }
};

const updateRssId = async (req, res) => {
  try {
    const feeds = await Feeds.find({});

    const feedResults = await Promise.all(
      feeds.map(async (item) => {
        if (!item?.feed_url) return null;

        try {
          const {
            _id,
            feed_url,
            show_id,
            show,
            publish_time,
            publish_frequency,
            publish_day,
            publish_month,
          } = item;

          const showDetails = await FeaturedStreamingModel.findOne({
            _id: show_id,
          });

          if (!showDetails) return null;

          // const uniqueEpisodes = uniquePayload(showDetails?._doc?.episodes);

          // const updatedPayload = {
          //   ...showDetails?._doc,
          //   episodes: uniqueEpisodes,
          // };

          // console.log("updatedPayload", updatedPayload);

          // if (updatedPayload == "null" || updatedPayload == undefined) {
          //   console.log(updatedPayload);
          // }

          // const updateShowById = await FeaturedStreamingBusiness.updateShowById(
          //   show_id,
          //   updatedPayload
          // );

          const result = await parser.parseURL(feed_url);
          if (!result?.items?.length) return null;

          const allGuids = [];

          result.items.forEach((info) => {
            if (info?.guid) {
              allGuids.push(info.guid);
            }
          });

          const modifiedIds = allGuids
            ?.reverse()
            ?.map((item, index) => ({ [index + 1]: item }));

          const aggregatedPayload = {
            _id,
            feed_url,
            show_id,
            show,
            episodes: modifiedIds,
            publish_time,
            publish_day,
            publish_frequency,
            publish_month,
          };

          await Feeds.updateOne(
            { _id },
            { $set: { episodes: aggregatedPayload.episodes } }
          );

          // return {
          //   show: updatedPayload?.show_name,
          //   status: updateShowById?.modifiedCount,
          // };
          return aggregatedPayload;
        } catch (error) {
          console.error(`Error processing:`, error?.message);
          return { _id: item._id, updated: false, error: error.message };
        }
      })
    );
    const successfulUpdates = feedResults;
    // .filter((result) => result?.updated);
    res.json({ updatedFeeds: successfulUpdates });
  } catch (err) {
    console.error("Error in updateRssId:", err);
    return errorResponse(res, err.message, 500);
  }
};

const getAlllimitShows = async (req, res) => {
  try {
    const start = req.params.start;
    const end = req.params.end;
    // console.log(start)
    // console.log(end)
    const data = {
      start,
      end,
    };

    const shows = await FeaturedStreamingBusiness.getAlllimitShows(data);
    const show_count = await Show.find().count();
    return successResponse(
      res,
      { message: "List of shows fetched", data: shows, data_count: show_count },
      200
    );
  } catch (err) {
    console.log(err);
    return errorResponse(res, "An error occurred while fetching shows", 500);
  }
};

const getDetailsByShowName = async (req, res) => {
  try {
    const name = req.params.name;
    const shows = await FeaturedStreamingBusiness.getDetailsByName(name);
    return successResponse(
      res,
      { message: "List of shows fetched", data: shows },
      200
    );
  } catch (err) {
    console.log(err);
    return errorResponse(res, "An error occurred while fetching shows", 500);
  }
};

// View All Shows
const newReleases = async (req, res) => {
  try {
    const shows = await FeaturedStreamingBusiness.getnewReleases();
    return successResponse(
      res,
      { message: "List of newReleases fetched", data: shows },
      200
    );
  } catch (err) {
    return errorResponse(
      res,
      "An error occurred while fetching newReleases",
      500
    );
  }
};
// Get getAllShowsByHighListensLast7Days
const getAllShowsByHighListens = async (req, res) => {
  try {
    const shows =
      await FeaturedStreamingBusiness.getAllShowsByHighListensLast7Days();
    return successResponse(res, { message: "List fetched", data: shows }, 200);
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching ", 500);
  }
};

// View Show by ID
const viewShowById = async (req, res) => {
  try {
    const showId = req.params.id;
    const show = await FeaturedStreamingBusiness.getShowById(showId);
    if (!show) {
      return errorResponse(res, "Show not found", 404);
    }
    return successResponse(res, { message: "Show found", data: show }, 200);
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching the show", 500);
  }
};

const viewShowBySlug = async (req, res) => {
  try {
    let show_slug;
    const slug = req.params.slug;
    if (slug.includes("https:")) {
      const parsedUrl = new URL(slug);
      show_slug = parsedUrl.pathname.replace("/shows/", "");
      show_slug.endsWith("/") ? show_slug.slice(0, -1) : show_slug;
    } else {
      show_slug = slug;
    }
    const show = await FeaturedStreamingBusiness.getShowBySlug({ show_slug });

    if (!show) {
      return errorResponse(res, "Show not found", 404);
    }
    return successResponse(res, { message: "Show found", data: show[0] }, 200);
  } catch (err) {
    console.error(err);
    return errorResponse(res, "An error occurred while fetching the show", 500);
  }
};

// Edit Show by ID
const editShow = async (req, res) => {
  try {
    const showId = req.params.id;
    const updatedData = req.body;
    const email = updatedData.user_email;

    // Check if episodes array is provided and not empty
    let episodes = updatedData.episodes || [];
    let lastEpisode =
      episodes.length > 0 ? episodes[episodes.length - 1] : undefined;

    // Check if lastEpisode is defined before accessing its properties
    const ep_name = lastEpisode ? lastEpisode.episode_name : "";
    const ep_desc = lastEpisode ? lastEpisode.episode_description : "";

    const showImage = updatedData.show_banner || "";
    const showName = updatedData.show_name || "";
    const description = updatedData.show_description || "";

    // await EpisodeEmail(email, showImage, showName, description, ep_name, ep_desc);
    console.log("Episode Data", lastEpisode);

    // Check if lastEpisode is defined before accessing its properties
    const notification_title = lastEpisode ? lastEpisode.episode_name : "";
    const notification_image = lastEpisode ? lastEpisode.episode_image : "";
    const notification_message = lastEpisode
      ? lastEpisode.episode_description
      : "";
    console.log(
      ">>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>",
      notification_title
    );

    const notificationPayload = {
      notification: {
        title: notification_title,
        body: `New Show Added`,
        mutable_content: true,
        sound: "Tri-tone",
      },
      data: {
        url: notification_image,
        dl: "",
      },
    };

    const registrationIds = updatedData?.device_token || [];

    // Check if registrationIds array is not empty
    if (registrationIds.length > 0) {
      // Notification.sendGlobalNotification(registrationIds, notificationPayload);
    }

    // await addNotifications(notification_title, notification_image, notification_message);

    const uniqueEps =
      updatedData?.update_type === "import"
        ? uniquePayload(updatedData?.episodes)
        : updatedData?.episodes;

    delete updatedData?.update_type;

    const updatedPayload = {
      ...updatedData,
      episodes: uniqueEps,
    };

    // console.log("updatedPayload", updatedPayload);

    const updatedShow = await FeaturedStreamingBusiness.updateShowById(
      showId,
      updatedPayload
    );

    return successResponse(
      res,
      { message: "Show updated successfully", data: updatedShow },
      200
    );
  } catch (err) {
    console.log(err);
    return errorResponse(res, "An error occurred while updating the show", 500);
  }
};

// Delete Show by ID
const deleteShow = async (req, res) => {
  try {
    const showId = req.params.id;
    await FeaturedStreamingBusiness.deleteShowById(showId);
    return successResponse(res, { message: "Show deleted successfully" }, 200);
  } catch (err) {
    return errorResponse(res, "An error occurred while deleting the show", 500);
  }
};

const deleteEpisode = async (req, res) => {
  try {
    const showId = req.params.show_id;
    const episodeId = req.params.episode_id;
    await FeaturedStreamingBusiness.deleteEpisodeById(showId, episodeId);
    return successResponse(
      res,
      { message: "Episode deleted successfully" },
      200
    );
  } catch (err) {
    return errorResponse(res, "An error occurred while deleting the show", 500);
  }
};

// Delete Show by ID
const deleteBanner = async (req, res) => {
  try {
    const bannerId = req.params.id;
    await FeaturedStreamingBusiness.deleteBannerById(bannerId);
    return successResponse(
      res,
      { message: "Banner deleted successfully" },
      200
    );
  } catch (err) {
    console.log(err);
    return errorResponse(res, "An error occurred while deleting the show", 500);
  }
};

// Get getAllShowsByHighListensLast7Days
const Audiobooks = async (req, res) => {
  try {
    const shows = await FeaturedStreamingBusiness.getAllAudiobooks();
    console.log(shows.length);
    return successResponse(res, { message: "List fetched", data: shows }, 200);
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching ", 500);
  }
};

// Get getAllShowsByHighListensLast7Days
const AudioDrama = async (req, res) => {
  try {
    const shows = await FeaturedStreamingBusiness.getAllAudioDrama();
    console.log(shows.length);
    return successResponse(res, { message: "List fetched", data: shows }, 200);
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching ", 500);
  }
};

// Get getAllShowsByHighListensLast7Days
const ShortStories = async (req, res) => {
  try {
    const shows = await FeaturedStreamingBusiness.getAllShortStories();
    console.log(shows.length);
    return successResponse(res, { message: "List fetched", data: shows }, 200);
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching ", 500);
  }
};

// Get getAllShowsByHighListensLast7Days
const Poadcast = async (req, res) => {
  try {
    const shows = await FeaturedStreamingBusiness.getAllPoadcast();
    console.log(shows.length);
    return successResponse(res, { message: "List fetched", data: shows }, 200);
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching ", 500);
  }
};

// Get getAllShowsByHighListensLast7Days
const Marathi = async (req, res) => {
  try {
    const shows = await FeaturedStreamingBusiness.getAllMarathi();
    console.log(shows.length);
    return successResponse(res, { message: "List fetched", data: shows }, 200);
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching ", 500);
  }
};

// Get getAllShowsByHighListensLast7Days
const Gujarati = async (req, res) => {
  try {
    const shows = await FeaturedStreamingBusiness.getAllGujarati();
    console.log(shows.length);
    return successResponse(res, { message: "List fetched", data: shows }, 200);
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching ", 500);
  }
};

// Get getAllShowsByHighListensLast7Days
const Bhojpuri = async (req, res) => {
  try {
    const shows = await FeaturedStreamingBusiness.getAllBhojpuri();
    console.log(shows.length);
    return successResponse(res, { message: "List fetched", data: shows }, 200);
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching ", 500);
  }
};

// Get getAllShowsByHighListensLast7Days
const Bengali = async (req, res) => {
  try {
    const shows = await FeaturedStreamingBusiness.getAllBengali();
    console.log(shows.length);
    return successResponse(res, { message: "List fetched", data: shows }, 200);
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching ", 500);
  }
};

// Get getAllShowsByHighListensLast7Days
const Punjabi = async (req, res) => {
  try {
    const shows = await FeaturedStreamingBusiness.getAllPunjabi();
    console.log(shows.length);
    return successResponse(res, { message: "List fetched", data: shows }, 200);
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching ", 500);
  }
};

const addBanner = async (req, res) => {
  try {
    const BannerData = req.body;
    const newBanners = [];
    const existingBanners = [];

    for (const data of BannerData) {
      const existingBanner = await BannerModel.findOne({
        show_id: data.show_id,
      });
      if (!existingBanner) {
        const newBanner = await FeaturedStreamingBusiness.addBanner(data);
        newBanners.push(newBanner);
      } else {
        existingBanners.push(data);
      }
    }

    successResponse(
      res,
      {
        message: "Banners added successfully",
        newBanners: newBanners,
        existingBanners: existingBanners,
      },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while adding the Banners", 500);
  }
};

//update banner

const updateBanner = async (req, res, next) => {
  try {
    // const id=req.params.bannerId;
    //  const updatedBanner=await BannerModel.findByIdAndUpdate(id,req.body,{new:true});
    // const bannerOps = req.body.map(({ show_id, ...updateFields }) => ({
    //   updateOne: {
    //     filter: { show_id },
    //     update: { $set: updateFields },
    //   },
    // }));
    const data = req.body;
    const updateBanner = await Promise.all(
      data?.map(async (item) => {
        const bannerUpdate = await BannerModel.findOneAndUpdate(
          { _id: item?.id },
          { $set: { banner_order: item?.banner_order } }
        );
        return bannerUpdate;
      })
    );
    successResponse(
      res,
      { message: "Banners order updated successfully", data: updateBanner },
      200
    );
  } catch (err) {
    console.log(err.message);
    errorResponse(res, "An error occurred while updating the Banners", 500);
  }
};

// getAllBanner
const getBanner = async (req, res) => {
  try {
    const banner = await FeaturedStreamingBusiness.getAllBanner();

    if (banner.length === 0) {
      return successResponse(
        res,
        { message: "No banners found", data: [] },
        200
      );
    }

    // Sort banners by banner_order in ascending order
    banner.sort((a, b) => a.banner_order - b.banner_order);

    const bannerWithShows = [];
    for (let i = 0; i < banner.length; i++) {
      const show_id = banner[i].show_id;
      const banner_order = banner[i].banner_order;
      const show = await Show.findOne({ _id: show_id }).select({
        show_banner: 1,
        show_name: 1,
        show_slug: 1,
     
      });
      bannerWithShows.push({
        id: banner[i]._id,
        show_id: show_id,
        banner_order: banner_order,
        createdOn: banner[i].createdOn,
        created_on_milis: new Date(banner[i].createdOn).getTime(),
        show: show,
      });
    }
    return successResponse(
      res,
      { message: "List of banners and shows fetched", data: bannerWithShows },
      200
    );
  } catch (err) {
    console.log(err);
    return errorResponse(
      res,
      "An error occurred while fetching banners and shows",
      500
    );
  }
};

const addShowCount = async (req, res, next) => {
  try {
    const showListen = req.body;
    const newCount = await ShowDal.addShowCount(showListen);
    successResponse(
      res,
      { message: "Show Counted successfully", data: showListen },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while adding the show", 500);
  }
};

//add show count per -- 60 seconds --

const addCount = async (req, res, next) => {
  try {
    const showListen = req.body;
    const newCount = await ShowDal.addCount(showListen);
    successResponse(
      res,
      { message: "Show Counted successfully", data: showListen },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while adding the show", 500);
  }
};

// View All Shows
const viewShowByCount = async (req, res) => {
  try {
    const shows = await ShowDal.getAllShowsCount();
    // console.log("shows",shows)
    successResponse(
      res,
      { message: "List of shows fetched", data: shows },
      201
    );
  } catch (error) {
    // console.error(error);
    errorResponse(res, "An error occurred while adding the show", 500);
  }
};

// View All Shows
const viewByCount = async (req, res) => {
  try {
    const shows = await ShowDal.getAllCount();
    successResponse(
      res,
      { message: "List of shows fetched", data: shows },
      201
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while adding the show", 500);
  }
};

//home shows by their types

const viewShows = async (req, res) => {
  try {
    const shows = await FeaturedStreamingBusiness.getAllShows();
    return successResponse(
      res,
      { message: "List of shows fetched", data: shows },
      200
    );
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching shows", 500);
  }
};

const getonlyshows = async (req, res, next) => {
  try {
    const showId = req.params.showId;
    const shows = await ShowDal.getonlyshows(showId);
    return successResponse(
      res,
      { message: "List of shows fetched", data: shows },
      200
    );
  } catch (err) {
    return errorResponse(res, "An error occurred while fetching shows", 500);
  }
};

const showsEpisodes = async (req, res, next) => {
  try {
    const showId = req.params.show_id;
    const limit = parseInt(req.query.limit) || 10;
    const offset = parseInt(req.query.offset) || 0;

    const shows = await ShowDal.showsEpisodes(showId, limit, offset);
    return successResponse(
      res,
      { message: "List of show & episode fetched", data: shows },
      200
    );
  } catch (err) {
    console.error(err);
    return errorResponse(res, "An error occurred while fetching shows", 500);
  }
};

const singleEpisode = async (req, res, next) => {
  try {
    const episodeId = req.params.ep_id;
    console.log("episodeId", episodeId);
    const episode = await ShowDal.episodeDetails(episodeId);
    return successResponse(
      res,
      { message: "Episode details fetched successfully!", data: episode },
      200
    );
  } catch (err) {
    console.error(err);
    return errorResponse(res, "An error occurred while fetching shows", 500);
  }
};

const getShowsByCategory = async (req, res) => {
  try {
    const categoryId = req.params.categoryId;
    const limit = parseInt(req.query.limit) || 100; // Default limit to 10 if not provided
    const offset = parseInt(req.query.offset) || 0; // Default offset to 0 if not provided

    const shows = await Show.find({ category_id: categoryId })
      .skip(offset)
      .limit(limit);
    const totalCount = await Show.countDocuments({ category_id: categoryId });

    if (!shows || shows.length === 0) {
      return successResponse(
        res,
        {
          message: "List of shows fetched",
          shows: [],
          total_count: 0,
        },
        200
      );
    }

    const showDetails = shows.map((show) => ({
      show_id: show._id,
      show_name: show.show_name,
      show_slug: show.show_slug,
      show_subtitle: show.show_subtitle,
      show_type: show.show_type,
      show_image: show.show_image,
      show_artist: show.show_artist,
      update_frequency: show.update_frequency,
    }));
    return successResponse(
      res,
      {
        message: "List of shows fetched",
        shows: showDetails,
        total_count: totalCount,
      },
      200
    );
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error" });
  }
};

const getShowsByLanguage = async (req, res) => {
  try {
    const languageId = req.params.languageId;
    const limit = parseInt(req.query.limit) || 100; // Default limit to 10 if not provided
    const offset = parseInt(req.query.offset) || 0; // Default offset to 0 if not provided
    console.log(languageId);
    const shows = await Show.find({ show_language: languageId })
      .skip(offset)
      .limit(limit);
    console.log(shows);
    const totalCount = await Show.countDocuments({ show_language: languageId });

    if (!shows || shows.length === 0) {
      return res
        .status(404)
        .json({ message: "No shows found for this language ID" });
    }

    const showDetails = shows.map((show) => ({
      show_id: show._id,
      show_name: show.show_name,
      show_slug: show.show_slug,
      show_subtitle: show.show_subtitle,
      show_type: show.show_type,
      show_image: show.show_image,
      show_artist: show.show_artist,
      show_language: show.show_language,
      update_frequency: show.update_frequency,
    }));
    return successResponse(
      res,
      {
        message: "List of shows fetched",
        shows: showDetails,
        total_count: totalCount,
      },
      200
    );
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error" });
  }
};

// const getEpisodeById = async (req, res) => {
//   try {
//     const { episodeId } = req.params;

//     const episode = await Show.aggregate([
//       {
//         $match: {
//           "episodes._id": mongoose.Types.ObjectId(episodeId)
//         }
//       },
//       {
//         $project: {
//           episodes: {
//             $filter: {
//               input: "$episodes",
//               cond: { $eq: ["$$this._id", mongoose.Types.ObjectId(episodeId)] }
//             }
//           }
//         }
//       }
//     ]);

//     if (!episode || episode.length === 0 || !episode[0].episodes || episode[0].episodes.length === 0) {
//       return res.status(404).json({ message: 'Episode not found' });
//     }

//     res.json(episode[0].episodes[0]);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server Error' });
//   }
// };

const getEpisodesById = async (req, res, next) => {
  try {
    const episode_id = req.params.episode_id;

    const episode = await ShowDal.getEpisodes(episode_id);

    if (!episode) {
      return res
        .status(200)
        .json({ status: false, statusCode: 404, message: "Episode not found" });
    }
    return successResponse(
      res,
      { message: "Episode data fetched", data: episode },
      200
    );
  } catch (err) {
    console.error(err);
    return errorResponse(res, "An error occurred while fetching shows", 500);
  }
};

module.exports = {
  // getEpisodeById,
  getShowsByLanguage,
  singleEpisode,
  getAllShowDetails,
  updateRssId,
  getShowsByCategory,
  showsEpisodes,
  getAllShowsdashboard,
  viewShows,
  addShowCount,
  addShow,
  allPublishedShows,
  allEpisodePublish,
  viewAllShows,
  viewShowById,
  editShow,
  deleteShow,
  deleteEpisode,
  viewShowBySlug,
  newReleases,
  getAllShowsByHighListens,
  Audiobooks,
  AudioDrama,
  ShortStories,
  Poadcast,
  Marathi,
  Gujarati,
  Bhojpuri,
  Bengali,
  Punjabi,
  addBanner,
  getBanner,
  deleteBanner,
  getDetailsByShowName,
  fetchImportShows,
  getAlllimitShows,
  viewShowByCount,
  rssAvailability,
  addCount,
  viewByCount,
  updateBanner,
  getonlyshows,
  getEpisodesById,
};
