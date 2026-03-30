const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// import routes
const productRoutes = require("./routes/products");

// use routes
app.use("/api/products", productRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));