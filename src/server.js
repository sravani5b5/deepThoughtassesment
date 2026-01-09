require("dotenv").config();
console.log("PORT:", process.env.PORT);

const app = require("./app");
const { connectDB } = require("./config/db");

const PORT = process.env.PORT || 3000;
console.log("ENV CHECK:", process.env.PORT, process.env.MONGO_URI);


connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});