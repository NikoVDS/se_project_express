require("dotenv").config();

const express = require("express");
const { errors } = require("celebrate");
const mongoose = require("mongoose");

const app = express();
const cors = require("cors");

const { requestLogger, errorLogger } = require("./middlewares/logger");

const mainRouter = require("./routes/index");

const { PORT = 3001 } = process.env;

const errorHandler = require("./middlewares/error-handler");

mongoose
  .connect("mongodb://127.0.0.1:27017/wtwr_db")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch(console.error); // Here you could also do: .catch((err) => console.error(err));

app.use(cors());

app.use(requestLogger);

app.use(express.json());

app.get("/crash-test", () => {
  setTimeout(() => {
    throw new Error("Server will crash now");
  }, 0);
});
app.use("/", mainRouter);

app.use(errorLogger);

app.use(errors());

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
