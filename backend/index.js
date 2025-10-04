require("dotenv").config();
const app = require("./app");
const config = require("./src/config");
require("./src/config/db"); // 👈 DB connection initialize

app.listen(config.PORT, () => {
  console.log(`Server is running on ${config.PORT}`);
});
