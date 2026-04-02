const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require("mongoose");

app.use(cors());
app.use(express.json());

// 🔗 MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/clickcart")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log("DB Error:", err));

// 📦 Product Schema
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true }
});

const Product = mongoose.model("Product", productSchema);

// 📥 GET ALL PRODUCTS
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products" });
  }
});

// ➕ ADD PRODUCTS (ONLY ONCE)
app.get("/add", async (req, res) => {
  try {
    const count = await Product.countDocuments();

    if (count > 0) {
      return res.send("Products already exist ⚠️");
    }

    await Product.insertMany([
      {
        name: "Nike Air Max",
        price: 5000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80"
      },
      {
        name: "Adidas Sneakers",
        price: 4500,
        image: "https://images.unsplash.com/photo-1600181952453-3f3cb32c7b20?auto=format&fit=crop&w=500&q=80"
      },
      {
        name: "Puma T-Shirt",
        price: 1200,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80"
      },
      {
        name: "Fossil Watch",
        price: 7000,
        image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=500&q=80"
      },
      {
        name: "Boat Headphones",
        price: 2000,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80"
      },
      {
        name: "Apple iPhone",
        price: 80000,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80"
      },
      {
        name: "Samsung Galaxy",
        price: 60000,
        image: "https://images.unsplash.com/photo-1510557880182-3c3f6f9a18b9?auto=format&fit=crop&w=500&q=80"
      },
      {
        name: "HP Laptop",
        price: 55000,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80"
      },
      {
        name: "Gaming Chair",
        price: 12000,
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=500&q=80"
      },
      {
        name: "Smart Watch",
        price: 10000,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80"
      }
    ]);

    res.send("Products Added Successfully ✅");
  } catch (error) {
    res.status(500).send("Error adding products");
  }
});

// 🧪 TEST ROUTE
app.get("/", (req, res) => {
  res.send("ClickCart Backend Running 🚀");
});

// 🚀 SERVER
app.listen(5000, () => console.log("Server running on port 5000"));