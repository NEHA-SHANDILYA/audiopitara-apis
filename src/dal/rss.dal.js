const FeaturedStreaming = require("../models/FeaturedStreaming.model");
const Feeds = require("../models/rss.model");
const existShow = require("../../utils/helper/sheetShow.json");

const feedDetails = async () => {
  try {
    return await Feeds.find({});
  } catch (error) {
    throw error;
  }
};

const updateFeed = async (show, body) => {
  try {
    let show_id;
    let publish_day;
    let publish_time;
    let publish_frequency;
    let updatedShowId = show?.includes("+") ? show?.split("+")[0] : show;
    const { publish_month, feed_url, feed_uid } = body;

    if (body?.show_id) {
      show_id = body.show_id;
      publish_day = body.publish_day;
      publish_time = body.publish_time;
      publish_frequency = body.publish_frequency;
    } else {
      // const showDetails = await FeaturedStreaming.findOne({
      //   show_name: { $regex: show?.replace(/^\s+|\s+$/g, "")?.split(" ")[0] },
      // });

      const showDetails = await FeaturedStreaming.findById({
        _id: updatedShowId,
      });

      if (showDetails) {
        show_name = showDetails.show_name;
        show_id = showDetails._id;
        publish_day = "1";
        publish_time = showDetails.show_publish_time;
        publish_frequency = showDetails.update_frequency;
      } else {
        throw new Error("Show details not found");
      }
    }

    const existingFeed = await Feeds.findOne({
      show_id: updatedShowId,
    });
    if (show?.includes("+")) {
      const pullQuery = {
        $pull: {
          episodes: {
            $or: body.map((num) => ({ [num]: { $exists: true } })),
          },
        },
      };
      return await Feeds.updateOne({ show_id }, pullQuery);
    } else {
      if (existingFeed) {
        return await Feeds.updateOne(
          { show_id },
          {
            $set: {
              publish_day:
                publish_day?.length > 0
                  ? publish_day
                  : existingFeed?.publish_day,
              publish_time,
              publish_month,
              publish_frequency,
              feed_url,
              show_id,
              show: body?.show,
            },
            $addToSet: {
              episodes: {
                $each: Array.isArray(feed_uid) ? feed_uid : [feed_uid],
              },
            },
          }
        );
      } else {
        const feed = new Feeds({
          show: body?.show,
          show_id,
          feed_url,
          publish_day,
          publish_time,
          publish_month,
          publish_frequency,
          episodes: Array.isArray(feed_uid) ? feed_uid : [feed_uid],
        });
        return await feed.save();
      }
    }
  } catch (error) {
    console.error("Error updating feed:", error.message);
    return error;
  }
};

const deleteFeed = async (show) => {
  try {
    return await Feeds.deleteOne({ show_id: show });
  } catch (error) {
    throw error;
  }
};

const fetchFeed = async (show) => {
  try {
    const findRes = await Feeds.findOne({ show_id: show });
    // const findAll = await Feeds.find({});
    // const filterShows = await Promise.all(
    //   findAll?.map(async (item) => {
    //     const showTitle = await FeaturedStreaming.find({
    //       show_name: item.show,
    //     });
    //     let org_id =
    //       showTitle[0]?.show_name?.toLowerCase() === item?.show?.toLowerCase()
    //         ? showTitle[0]?._id
    //         : item?.show_id;
    //     const updateFeed = await Feeds.updateOne(
    //       { _id: item._id },
    //       { $set: { show_id: org_id } }
    //     );
    //     return updateFeed;
    //   })
    // );
    return findRes;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  feedDetails,
  updateFeed,
  deleteFeed,
  fetchFeed,
};
