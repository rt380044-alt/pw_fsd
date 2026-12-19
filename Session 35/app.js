import express from "express";
import userRoutes from "./routes/userRoutes.js";
const app = express();
app.use("/user", userRoutes);
app.get("/", (req, res) => {
  res.send("name page");
});
app.get("/about", (req, res) => {
  res.send("about page");
});
app.listen(3000, () => {
  console.log("server is running on port 3000");
});