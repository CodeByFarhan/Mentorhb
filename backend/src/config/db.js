
const mongoose = require("mongoose");

const config = require("./index");

mongoose.set("strictQuery", true);
// Connect to MongoDB 
mongoose  
  .connect(config.DB_URL)
  .then(() => {
    console.log("Mongoose connection done");
  })
  .catch((e) => {
    console.log("Mongoose connection error");
    console.error(e);
  });
//Event listeners for mongoose connection
mongoose.connection.on("connected", () => {
  console.log("Mongoose default connection open to " + config.DB_URL);
});

mongoose.connection.on("error", (err) => {
  console.error("Mongoose default connection error: " + err);
});

mongoose.connection.on("disconnected", () => {
  console.log("Mongoose default connection disconnected");
});

//Without this, the Node process might hang if MongoDB connections remain open.
process.on("SIGINT", () => {
  process.exit(0);
});

module.exports = mongoose.connection;
