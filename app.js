const express = require("express");
const mongoose = require("mongoose");
const mainRouter = require("./routes/index");

const app = express();
const { PORT = 3001 } = process.env;

mongoose
  .connect("mongodb://127.0.0.1:27017/wtwr_db")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch(console.error); // Here you could also do: .catch((err) => console.error(err));

app.use((req, res, next) => {
  req.user = {
    _id: "69b7f64f032d5c33058d28c8", // paste the _id of the test user created in the previous step
  };
  next();
}); // This piece of (middleware) function has to go before the routes, otherwise req.user won't be available in the controllers.

app.use(express.json());
app.use("/", mainRouter);
app.use("*", (req, res) => {
  res.status(404).send({ message: "Requested resource not found" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
