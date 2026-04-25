const mongoose = require('mongoose');

const mongoUrl = "mongodb://127.0.0.1:27017/inotebook";

const connectDb = () => {
  return mongoose.connect(mongoUrl);
};

module.exports = connectDb;
