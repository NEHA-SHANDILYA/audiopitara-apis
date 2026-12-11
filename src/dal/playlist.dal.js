const Playlist = require("../models/playlist.model");
const Show = require("../models/FeaturedStreaming.model");

const addPlaylist = async (playlistData) => {
  try {
    const newPlaylist = new Playlist(playlistData);
    return await newPlaylist.save();
  } catch (error) {
    throw error;
  }
};

const getPlaylistById = async (playlistId, limit, offset) => {
  try {
    const playlist = await Playlist.findById(playlistId).slice(
      "playlist_episodes",
      [offset, limit]
    );
    const playlistep = await Playlist.findById(playlistId);
    const totalPlaylistEpisodesCount = playlistep.playlist_episodes.length;

    return {
      playlist: playlist,
      total_playlist_episodes_count: totalPlaylistEpisodesCount,
    };
  } catch (error) {
    throw error;
  }
};

const getPlaylistByUserAndName = async (userId, playlistName) => {
  try {
    // Implement logic to query MongoDB and check for existing playlist
    const existingPlaylist = await PlaylistModel.findOne({
      user_id: userId,
      playlist_name: playlistName,
    });
    return existingPlaylist;
  } catch (error) {
    throw error;
  }
};
const getPlaylistByUser = async (user_id, limit, offset) => {
  try {
    const filter = { user_id: user_id };

    const playlists = await Playlist.find(filter)
      .select("-playlist_episodes")
      .limit(limit)
      .skip(offset)
      .populate("playlist_episodes");

    const playlistsCount = await Playlist.countDocuments(filter);
    const playlistsWithEpisodeCount = playlists.map((playlist) => ({
      ...playlist.toObject(),
      playlist_episodes_count: playlist.playlist_episodes.length,
    }));

    playlistsWithEpisodeCount.forEach(
      (playlist) => delete playlist.playlist_episodes
    );

    return {
      playlists: playlistsWithEpisodeCount,
      total_count: playlistsCount,
    };
  } catch (error) {
    throw error;
  }
};

// playlist by user and playlistId
const getPlaylistByUserPlayId = async (user_id, playId, limit, offset) => {
  try {
    const filter = { user_id: user_id, _id: playId };

    const playlists = await Playlist.find(filter)
      .select("-playlist_episodes")
      .limit(limit)
      .skip(offset)
      .populate("playlist_episodes");

    const playlistsCount = await Playlist.countDocuments(filter);
    const playlistsWithEpisodeCount = playlists.map((playlist) => ({
      ...playlist.toObject(),
      playlist_episodes_count: playlist.playlist_episodes.length,
    }));

    playlistsWithEpisodeCount.forEach(
      (playlist) => delete playlist.playlist_episodes
    );

    return playlistsWithEpisodeCount[0];
  } catch (error) {
    throw error;
  }
};

const getPlaylistByUserv2 = async (user_id, limit, offset) => {
  try {
    const filter = { user_id: user_id };
    const playlists = await Playlist.find(filter);
    return playlists;
  } catch (error) {
    throw error;
  }
};

// playlist with episode details
// const getPlaylistByUsers2 = async (user_id, limit, offset) => {
//   try {
//     const filter = { user_id: user_id };
//     const playlists = await Playlist.find(filter)
//       .skip(offset)
//       .limit(limit)
//       .lean();
//     const play = await Playlist.find(filter);
//     const count = play.length;

//     const episodeIds = playlists.flatMap((playlist) =>
//       playlist.playlist_episodes.map((episode) => episode.episode_id)
//     );

//     const episodes = await Show.find({ "episodes._id": { $in: episodeIds } })
//       .select(
//         "episodes._id episodes.episode_slug episodes.episode_name episodes.episode_image episode.episode_audio episodes.episode_author episodes.episode_writer episodes.episode_narrator episodes.episode_podcaster episodes.episode_artist episodes.episode_duration episodes.episode_description"
//       )
//       .lean();

//     const episodeMap = new Map(
//       episodes.flatMap((show) =>
//         show.episodes.map((episode) => [episode._id.toString(), episode])
//       )
//     );

//     playlists.forEach((playlist) => {
//       playlist.playlist_episodes.forEach((episode) => {
//         const episodeDetails = episodeMap.get(episode.episode_id.toString());
//         if (episodeDetails) {
//           episode.episode_name = episodeDetails.episode_name;
//           episode.episode_slug = episodeDetails.episode_slug;
//           episode.episode_image = episodeDetails.episode_image;
//           episode.episode_author = episodeDetails.episode_author;
//           episode.episode_writer = episodeDetails.episode_writer;
//           episode.episode_narrator = episodeDetails.episode_narrator;
//           episode.episode_podcaster = episodeDetails.episode_podcaster;
//           episode.episode_artist = episodeDetails.episode_artist;
//           episode.episode_duration = episodeDetails.episode_duration;
//           episode.episode_description = episodeDetails.episode_description;
//         } else {
//           console.error(
//             `Episode details not found for episode ID: ${episode.episode_id}`
//           );
//         }
//       });
//     });

//     return { data: playlists, count: count };
//   } catch (error) {
//     throw error;
//   }
// };
const getPlaylistByUsers2 = async (user_id, limit, offset) => {
  try {
    const filter = { user_id: user_id };
    const playlists = await Playlist.find(filter)
      .skip(offset)
      .limit(limit)
      .lean()
      .select("-playlist_episodes");

    const allPlaylists = await Playlist.find(filter).lean();

    const modifiedPlaylists = playlists.map((playlist) => {
      const originalPlaylist = allPlaylists.find(
        (p) => p._id.toString() === playlist._id.toString()
      );
      const episodeCount = originalPlaylist
        ? originalPlaylist.playlist_episodes.length
        : 0;
      return {
        ...playlist,
        episode_count: episodeCount,
      };
    });

    const count = await Playlist.countDocuments(filter);

    return { data: modifiedPlaylists, count: count };
  } catch (error) {
    throw error;
  }
};

// episdes in playlists

const getPlaylistEpisode = async (user_id, playId, limit, offset) => {
  try {
    const filter = { user_id: user_id, _id: playId };
    const playlists = await Playlist.find(filter).lean();

    const episodeIds = playlists.flatMap((playlist) =>
      playlist.playlist_episodes.map((episode) => episode.episode_id)
    );

    const count = episodeIds.length;

    let data;
    if (limit === 0 && offset === 0) {
      // Return full data
      const episodes = await Show.find({
        "episodes._id": { $in: episodeIds },
      }).lean();

      const episodeMap = new Map(
        episodes.flatMap((show) =>
          show.episodes.map((episode) => [
            episode._id.toString(),
            { show_id: show._id, ...episode },
          ])
        )
      );

      playlists.forEach((playlist) => {
        playlist.playlist_episodes.forEach((episode) => {
          const episodeDetails = episodeMap.get(episode.episode_id.toString());
          if (episodeDetails) {
            episode.show_id = episodeDetails.show_id;
            episode.episode_name = episodeDetails.episode_name;
            episode.episode_slug = episodeDetails.episode_slug;
            episode.episode_image = episodeDetails.episode_image;
            episode.episode_author = episodeDetails.episode_author;
            episode.episode_writer = episodeDetails.episode_writer;
            episode.episode_narrator = episodeDetails.episode_narrator;
            episode.episode_podcaster = episodeDetails.episode_podcaster;
            episode.episode_artist = episodeDetails.episode_artist;
            episode.episode_duration = episodeDetails.episode_duration;
            episode.episode_description = episodeDetails.episode_description;
            episode.episode_type = episodeDetails.episode_type;
            episode.episode_audio = episodeDetails.episode_audio;
            episode.episode_number = episodeDetails.episode_number;
            episode.episode_season = episodeDetails.episode_season;
            episode.episode_sorting = episodeDetails.episode_sorting;
            episode.episode_duration = episodeDetails.episode_duration;
            episode.left_duration = episodeDetails.left_duration;
            episode.episode_access_type = episodeDetails.episode_access_type;
            episode.episode_publish_date = episodeDetails.episode_publish_date;
            episode.episode_publish_time = episodeDetails.episode_publish_time;
            episode.is_published = episodeDetails.is_published;
          } else {
            console.error(
              `Episode details not found for episode ID: ${episode.episode_id}`
            );
          }
        });
      });

      data = playlists[0].playlist_episodes;
    } else {
      // Paginate data
      const episodes = await Show.find({ "episodes._id": { $in: episodeIds } })
        .skip(offset)
        .limit(limit)
        .lean();

      const episodeMap = new Map(
        episodes.flatMap((show) =>
          show.episodes.map((episode) => [
            episode._id.toString(),
            { show_id: show._id, ...episode },
          ])
        )
      );

      playlists.forEach((playlist) => {
        playlist.playlist_episodes.forEach((episode) => {
          const episodeDetails = episodeMap.get(episode.episode_id.toString());
          if (episodeDetails) {
            episode.show_id = episodeDetails.show_id;
            episode.episode_name = episodeDetails.episode_name;
            episode.episode_slug = episodeDetails.episode_slug;
            episode.episode_image = episodeDetails.episode_image;
            episode.episode_author = episodeDetails.episode_author;
            episode.episode_writer = episodeDetails.episode_writer;
            episode.episode_narrator = episodeDetails.episode_narrator;
            episode.episode_podcaster = episodeDetails.episode_podcaster;
            episode.episode_artist = episodeDetails.episode_artist;
            episode.episode_duration = episodeDetails.episode_duration;
            episode.episode_description = episodeDetails.episode_description;
            episode.episode_type = episodeDetails.episode_type;
            episode.episode_audio = episodeDetails.episode_audio;
            episode.episode_number = episodeDetails.episode_number;
            episode.episode_season = episodeDetails.episode_season;
            episode.episode_sorting = episodeDetails.episode_sorting;
            episode.episode_duration = episodeDetails.episode_duration;
            episode.left_duration = episodeDetails.left_duration;
            episode.episode_access_type = episodeDetails.episode_access_type;
            episode.episode_publish_date = episodeDetails.episode_publish_date;
            episode.episode_publish_time = episodeDetails.episode_publish_time;
            episode.is_published = episodeDetails.is_published;
          } else {
            console.error(
              `Episode details not found for episode ID: ${episode.episode_id}`
            );
          }
        });
      });

      data = playlists[0].playlist_episodes.slice(offset, offset + limit);
    }

    return { data: data, count: count };
  } catch (error) {
    throw error;
  }
};

const getAllPlaylists = async () => {
  try {
    return await Playlist.find();
  } catch (error) {
    throw error;
  }
};

const updatePlaylist = async (playlistId, updateData) => {
  try {
    return await Playlist.findByIdAndUpdate(playlistId, updateData, {
      new: true,
    });
  } catch (error) {
    throw error;
  }
};

const deletePlaylist = async (playlistId) => {
  try {
    return await Playlist.findByIdAndDelete(playlistId);
  } catch (error) {
    throw error;
  }
};

// getting favourite playlist
const favouritePlaylist = async (user_id, show_id) => {
  try {
    // Implement logic to query MongoDB and check for existing playlist
    const favPlaylist = await Playlist.findOne({ user_id, show_id });
    const favourite = favPlaylist.is_favourite;
    return favourite;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addPlaylist,
  getPlaylistById,
  getAllPlaylists,
  updatePlaylist,
  deletePlaylist,
  getPlaylistByUser,
  getPlaylistByUserAndName,
  getPlaylistByUserv2,
  favouritePlaylist,

  getPlaylistByUserPlayId,
  getPlaylistByUsers2,
  getPlaylistEpisode,
};
