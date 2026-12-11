const mongoose = require('mongoose');

const connectToDB = () => {
  mongoose.connect('mongodb+srv://audiopitara:83r593yTtqPE91L7@cluster0.1yxqn2q.mongodb.net/audiopitara', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000, // Set a 5-second timeout for server selection
    socketTimeoutMS: 45000, // Set a 45-second timeout for socket connections
  })
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));
};

module.exports = { connectToDB };





