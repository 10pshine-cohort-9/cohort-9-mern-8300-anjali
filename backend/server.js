require("dotenv").config();
const db = require("./config/db");
const app = require("./app");
const logger = require("./utils/logger");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});


//backend server ko start krti hai and port pr run krti hai