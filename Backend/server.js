// 


const express = require('express');
const cors = require('cors');
const connectDB = require('./Config/db');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// Route imports
const product = require("./Routes/ProductRoute");
const cart = require("./Routes/CartRoute");
const wishlist = require("./Routes/WishlistRoutes");
const user = require("./Routes/UserRoutes");

// Routes
app.use("/api", product);
app.use("/apic", cart);
app.use("/apii", wishlist);
app.use("/user", user);

app.listen(5000, () => {
  console.log("server running");
});

