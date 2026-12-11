const mongoose = require('mongoose');

const typesSchema = new mongoose.Schema({
    section_name: {
        type: String,
        required: false,
    },
    section_slug: {
        type: String,
        required: false,
    },
    section_visibillity: {
        type: String,
        required: false,
    },
    section_length: {
        type: String,
        required: false,
    },
    section_days: {
        type: String,
        required: false,
    },
});


const Types = mongoose.model('HomeSection', typesSchema);

module.exports = Types;
