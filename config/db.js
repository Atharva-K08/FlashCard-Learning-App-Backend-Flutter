const { mongoose } = require("mongoose");

const connect_DB = () => {
  mongoose
    .connect(
      "mongodb://localhost:27017")
    .then(() => {
      console.log("DB connected successfully");
    })
    .catch(() => {
      console.log("Error Occured! Connection Failed at DB");
    });
};

module.exports = connect_DB;