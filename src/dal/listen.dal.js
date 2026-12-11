const Listen = require("../models/listen.model");
const FeaturedStreaming = require("../models/FeaturedStreaming.model");

const addListen = async (listenData) => {
  try {
    return await Listen.create(listenData);
    console.log(listenData);
  } catch (error) {
    throw error;
  }
};

const getListenById = async (listenId) => {
  try {
    return await Listen.findById(listenId);
  } catch (error) {
    throw error;
  }
};
const getListenByUserId = async (listenId, limit, offset) => {
  try {
    const query = { user_id: listenId };
    const listens = await Listen.find(query).slice("episode", [offset, limit]);

    const listensWithTotalEpisodeCount = listens.map((listen) => ({
      ...listen.toObject(),
      episode_array_length: listen.episode.length,
    }));

    return listensWithTotalEpisodeCount;
  } catch (error) {
    throw error;
  }
};

const getListenByUserIdv2 = async (listenId, limit, offset) => {
  try {
    const query = { user_id: listenId };
    const listens = await Listen.find(query);
    return listens;
  } catch (error) {
    throw error;
  }
};

// const getListenByUserIdv3 = async (listenId, limit, offset) => {
//   try {
//     const query = { user_id: listenId };
//     const listens = await Listen.find(query).sort({ createdOn: -1 });

//     const episodeDetailsPromises = listens.map(async (listen) => {
//       const episodeIds = listen.episode.slice(offset, offset + limit).map(item => item.episode_id);

//       const episodes = await FeaturedStreaming.find({'episodes._id': { $in: episodeIds }});

//       const episodeDetails = episodeIds.map(episodeId => {
//         const matchedEpisode = episodes.find(ep => ep.episodes.some(e => e._id.toString() === episodeId));

//         if (matchedEpisode) {
//           const episodeData = matchedEpisode.episodes.find(e => e._id.toString() === episodeId);
//           const matchedDetail = listen.episode.find(item => item.episode_id === episodeData._id.toString());

//           return {
//             episode_id: matchedDetail.episode_id || episodeData._id.toString(),
//             episode_name: episodeData.episode_name || "",
//             episode_image: episodeData.episode_image || "",
//             episode_audio: episodeData.episode_audio || "",
//             episode_slug: episodeData.episode_slug || "",
//             show_id: matchedEpisode._id || "",
//             show_name: matchedEpisode.show_name || "",
//             show_type: matchedEpisode.show_type || "",
//             publisher: matchedEpisode.publisher || "",
//             episode_podcaster: episodeData.episode_podcaster || "",
//             episode_narrator: episodeData.episode_narrator || "",
//             episode_author: episodeData.episode_author || "",
//             episode_artist: episodeData.episode_artist || [],
//             episode_writer: episodeData.episode_writer || "",
//             episode_duration: Number(episodeData.episode_duration) || Number(matchedDetail.episode_duration) || 0,
//             is_published: episodeData.is_published || matchedDetail.is_published || "0",
//             progress: matchedDetail.progress || 0.0,
//             timestamp: matchedDetail.timestamp || "",
//             timestamp_v2: Number(matchedDetail.timestamp) || 0,
//             episode_listen_count: Number(matchedDetail.episode_listen_count) || 0,
//             is_complete: matchedDetail.is_complete || false,
//             _id: matchedDetail._id || "",
//           };
//         } else {
//           // If episode not found in FeaturedStreaming, return default values
//           return {
//             episode_id: episodeId,
//             episode_name: "",
//             episode_image: "",
//             episode_audio: "",
//             episode_slug: "",
//             show_id: "",
//             show_name: "",
//             show_type: "",
//             publisher: "",
//             episode_podcaster: "",
//             episode_narrator: "",
//             episode_author: "",
//             episode_artist: [],
//             episode_writer: "",
//             episode_duration: 0,
//             is_published: "0",
//             progress: 0.0,
//             timestamp: "",
//             timestamp_v2: 0,
//             episode_listen_count: 0,
//             is_complete: false,
//             _id: "",
//           };
//         }
//       });

//       episodeDetails.sort((a, b) => b.timestamp_v2 - a.timestamp_v2);
//       return {
//         ...listen.toObject(),
//         episode: episodeDetails,
//         tc: listen.episode.length,
//         createdOn: listen.createdOn.getTime()
//       };
//     });

//     const result = await Promise.all(episodeDetailsPromises);

//     return result;
//   } catch (error) {
//     throw error;
//   }
// };

const getListenByUserIdv3 = async (listenId, limit, offset) => {
  try {
    const query = { user_id: listenId };
    const listens = await Listen.find(query).sort({ createdOn: -1 });
    const episodeDetailsPromises = listens.map(async (listen) => {
      const episodeIds = listen.episode.map((item) => item.episode_id);

      const episodes = await FeaturedStreaming.find({
        "episodes._id": { $in: episodeIds },
      });

      const episodeDetails = episodeIds.reduce((acc, episodeId) => {
        const matchedEpisode = episodes.find((ep) =>
          ep.episodes.some((e) => e._id.toString() === episodeId)
        );

        if (matchedEpisode) {
          const episodeData = matchedEpisode.episodes.find(
            (e) => e._id.toString() === episodeId
          );
          const matchedDetail = listen.episode.find(
            (item) => item.episode_id === episodeData._id.toString()
          );

          const parseDuration = (duration) => {
            const parts = duration.split(':').map(Number);
            const seconds = parts.pop();
            const minutes = parts.pop() || 0;
            const hours = parts.pop() || 0;
            return (hours * 3600 + minutes * 60 + seconds) * 1000;
          };

          const episodeDurationStr = episodeData.episode_duration || matchedDetail.episode_duration || "00:00:00";
          const episodeDurationMs = parseDuration(episodeDurationStr);

          acc.push({
            episode_id: matchedDetail.episode_id || episodeData._id.toString(),
            episode_name: episodeData.episode_name || "",
            episode_image: episodeData.episode_image || "",
            episode_audio: episodeData.episode_audio || "",
            episode_slug: episodeData.episode_slug || "",
            show_id: matchedEpisode._id || "",
            show_name: matchedEpisode.show_name || "",
            show_type: matchedEpisode.show_type || "",
            publisher: matchedEpisode.publisher || "",
            episode_podcaster: episodeData.episode_podcaster || "",
            episode_narrator: episodeData.episode_narrator || "",
            episode_author: episodeData.episode_author || "",
            episode_artist: episodeData.episode_artist || [],
            episode_writer: episodeData.episode_writer || "",
            episode_duration:
              (episodeData.episode_duration) ||
              (matchedDetail.episode_duration) ||
              0,
              v2_episode_duration: episodeDurationMs,
              
            is_published:
              episodeData.is_published || matchedDetail.is_published || "0",
            progress: matchedDetail.progress || 0.0,
            timestamp: matchedDetail.timestamp || "",
            timestamp_v2: Number(matchedDetail.timestamp) || 0,
            episode_listen_count:
              Number(matchedDetail.episode_listen_count) || 0,
            is_complete: matchedDetail.is_complete || false,
            _id: matchedDetail._id || "",
          });
        }

        return acc;
      }, []);

      episodeDetails.sort((a, b) => b.timestamp_v2 - a.timestamp_v2);

      const paginatedEpisodeDetails = episodeDetails.slice(
        offset,
        offset + limit
      );

      return {
        ...listen.toObject(),
        episode: paginatedEpisodeDetails,
        tc: episodeDetails.length,
        createdOn: listen.createdOn.getTime(),
      };
    });

    const result = await Promise.all(episodeDetailsPromises);

    return result.sort((a, b) => b.createdOn - a.createdOn);
  } catch (error) {
    console.error(error);
    throw error;
  }
};



const getAllListens = async () => {
  try {
    return await Listen.find();
  } catch (error) {
    throw error;
  }
};

const updateListen = async (listenId, updateData) => {
  try {
    return await Listen.findByIdAndUpdate(listenId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteListen = async (listenId) => {
  try {
    return await Listen.findByIdAndDelete(listenId);
  } catch (error) {
    throw error;
  }
};

const deleteEpisodeById = async (listenId, episodeId) => {
  try {
    const updatedListen = await Listen.findByIdAndUpdate(
      listenId,
      { $pull: { episode: { _id: episodeId } } },
      { new: true }
    );

    if (!updatedListen) {
      throw new Error("Listen not found");
    }

    return updatedListen;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addListen,
  getListenById,
  getAllListens,
  updateListen,
  deleteListen,
  getListenByUserId,
  deleteEpisodeById,
  getListenByUserIdv2,
  getListenByUserIdv3,
};
