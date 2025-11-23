const express = require('express');
const cors = require('cors');
const connectToMongo = require('./db');
connectToMongo();

const app = express();
const port = 3000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Routes
const auth = require("./routes/auth");
app.use("/user/auth", auth);

const productRoutes = require('./routes/product');
app.use("/product", productRoutes);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
