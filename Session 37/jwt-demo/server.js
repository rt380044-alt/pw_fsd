import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import session from "express-session";
import passport from "./passport-config.js"; // Import the configured passport instance


// dotenv.config({path: './.env'});
console.log("JWT Secret:", process.env.JWT_SECRET); // Log the JWT secret to verify it's loaded correctly
const app = express();
app.use(express.urlencoded({ extended: false}));
app.use(express.json());

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || "my_score_secret_key_123",
  resave: false,
  saveUninitialized: false,
}));
app.use(passport.initialize());
app.use(passport.session());

// initionalize passport
app.use(passport.initialize());
app.use(passport.session());
// Dummy user for demonstration


app.post("/login", passport.authenticate("local"), (req, res) => {
  // Generate a JWT token upon successful authentication
  const token = jwt.sign({ id: req.user.id, username: req.user.username }, process.env.JWT_SECRET || "my_score_secret_key_123", { expiresIn: "1h" });
  res.json({ token });
});
app.get("/protected", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  res.json({ message: "This is a protected route.", user: req.user });
});

// Start the server
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});