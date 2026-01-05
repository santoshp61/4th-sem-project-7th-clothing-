const express = require("express");
const cors = require("cors");

require("./db/mongo");

const userRoutes = require("./routes/users");
const productRoutes = require("./routes/products");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);
app.use("/products", productRoutes);

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000 🚀");
});
