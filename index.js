const dotenv = require("dotenv");
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const connectToDatabase = require("./src/database/connect");


dotenv.config();
connectToDatabase();
require("./modules/express");