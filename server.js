require("dotenv").config();

const express = require("express");
const app = express();
const port = process.env.PORT || 3001;

const productRouter = require('./routes/productRoutes')

//Mongoose / MongoDB
const connectToMongoDB = require("./config/connection");
connectToMongoDB(); //execute connection

app.get('/', (req, res) =>{
    res.send('<h1>📦 Zenith Product API | Landing 📦</h1>')
})

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`)
})