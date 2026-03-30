const express = require("express");
const cors = require("cors");
const generateRoute = require("./routes/generate");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/generate", generateRoute);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
