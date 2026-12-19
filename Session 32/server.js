import express from "express"
import userRouter from "./routes/user.routes.js";
const app = express();

app.use("/users",)

// const password = "qwerty123"
// const port = 3000;

console.log(process.env.PORT);
console.log(process.env.DB_PASSWORD);

app.listen(3000,() => {
    console.log("Server running on port 3000")

})