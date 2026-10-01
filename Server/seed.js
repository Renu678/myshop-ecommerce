const mongoose = require("mongoose");
require("dotenv").config();
const Product = require("./models/Product");

const products = [
  {
    name: "Smartphone",
    price: 15000,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    category: "Electronics",
    description: "A powerful smartphone with a great camera and long battery life.",
  },
  {
    name: "Laptop",
    price: 50000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
    category: "Electronics",
    description: "High performance laptop, perfect for work and gaming.",
  },
  {
    name: "Headphones",
    price: 2000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    category: "Accessories",
    description: "Noise-cancelling headphones with crystal clear sound.",
  },
  {
    name: "Smart Watch",
    price: 3500,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    category: "Accessories",
    description: "Track your fitness and notifications right from your wrist.",
  },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("Products Added Successfully!");
    process.exit();
  })
  .catch((err) => {
    console.log("Error:", err);
    process.exit(1);
  });
