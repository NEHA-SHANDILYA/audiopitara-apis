const mongoose = require('mongoose');

const homeShowSchema = new mongoose.Schema({
    show_id: {
        type: String,
        required: false,
    },
    show_custom_type: {
        type: String,
        required: false,
    },
    
});


const HomeShow = mongoose.model('HomeShow', homeShowSchema);

module.exports = HomeShow;
