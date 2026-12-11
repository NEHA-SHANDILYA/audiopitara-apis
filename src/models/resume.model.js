const mongoose = require('mongoose');

const episodeSchema = new mongoose.Schema({
    episode_id: String,
    episode_duration: String,
    episode_left_duration: String,
});


const resumeSchema = new mongoose.Schema({
    playback_show_id: {
        type: String,
        required: true,
    },

    user_id: {
        type: String,
        required: true,
    },

    playback_episodes: [episodeSchema],
    createdOn: {
        type: Date,
        default: Date.now,
    },
});

const Resume = mongoose.model('Resume', resumeSchema);

module.exports = Resume;
