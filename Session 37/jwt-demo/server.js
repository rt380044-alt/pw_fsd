// import express from "express";
// import jwt from "jsonwebtoken";
// import dotenv from "dotenv";
// import session from "express-session";
// import passport from "./passport-config.js"; // Import the configured passport instance


//  dotenv.config({path: './.env'});
// console.log("JWT Secret:", process.env.JWT_SECRET); // Log the JWT secret to verify it's loaded correctly
// const app = express();
// app.use(express.urlencoded({ extended: false}));
// app.use(express.json());

// // Session configuration
// app.use(session({
//   secret: process.env.SESSION_SECRET || "my_score_secret_key_123",
//   resave: false,
//   saveUninitialized: false,
// }));
// app.use(passport.initialize());
// app.use(passport.session());

// // initionalize passport
// app.use(passport.initialize());
// app.use(passport.session());
// // Dummy user for demonstration


// app.post("/login", passport.authenticate("local"), (req, res) => {
//   // Generate a JWT token upon successful authentication
//   const token = jwt.sign({ id: req.user.id, username: req.user.username }, process.env.JWT_SECRET || "my_score_secret_key_123", { expiresIn: "1h" });
//   res.json({ token });
// });
// app.get("/protected", (req, res) => {
//   if (!req.isAuthenticated()) {
//     return res.status(401).json({ error: "Unauthorized" });
//   }
//   res.json({ message: "This is a protected route.", user: req.user });
// });

// // Start the server
// const PORT = process.env.PORT || 3000
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });
import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config({path: './.env'});
console.log("JWT Secret:", process.env.JWT_SECRET); // Log the JWT secret to verify it's loaded correctly
const app = express();
app.use(express.json());

// Dummy user for demonstration

const user = {
  id: 1,
  username: "testuser",
  password: "password123", // In a real application, never store passwords in plain text
};
// Login API
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Check if the user exists and the password is correct
  if (user.username === username && user.password === password) {
    // Generate a JWT token
    const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET || "my_score_secret_key_123", { expiresIn: "1h" });
    res.json({ token });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  jwt.verify(token, process.env.JWT_SECRET || "my_score_secret_key_123", (err, user) => {
    if (err) {
      return res.status(403).json({ error: "Invalid token." });
    }
    req.user = user;
    next();
  });
};

app.get("/protected", authenticateToken, (req, res) => {
  res.json({ message: "This is a protected route.", user: req.user });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});