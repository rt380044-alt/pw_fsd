import mongoose from "mongoose";
import express from "express";
import { z } from "zod";
const app = express();
app.use(express.json());
await mongoose.connect("mongodb://localhost:27017/schoolDB");
  // ({
  //   serverSelectionTimeoutMS: 5000,
  // })
const orderSchema = new mongoose.Schema({
  customerName:
  {
    type: String,
    required: true,
    minlength: 3,
  },
  
  Items: [
    {
      productID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      unique: true,
      },
      ProductName: String,
      Quantity: Number,
      Price: Number
    },
  ],
  totalAmount: Number,
});

const order = mongoose.model("Order", orderSchema);
// const User = mongoose.model("User", userSchema);
// Zod Schema (API-level validation)

const orderZodSchema = z.object({
  customerName: z.string().min(3),
  Items: z.array(z.any()) // Replace z.any() with the actual Zod schema for each item
});

app.post("/orders", async (req, res) => {
  try {
    const parsedData = orderZodSchema.parse(req.body);

    // await order.create({
    //   customerName: parsedData.customerName,
    //   Items: parsedData.Items,
    //   totalAmount: parsedData.Items.reduce((total, item) => total + (item.Quantity * item.Price), 0)
    // });
    // console.log("Order created successfully");
    res.status(201).json({ message: "Order created successfully" });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(400).json({ message: "Invalid order data" });
  }
});
// console.log("Order created successfully");
app.listen(3000, () => {
  console.log("Server connected");
});