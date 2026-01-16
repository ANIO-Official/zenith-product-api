require("dotenv").config();

const express = require("express");
const app = express();
const port = process.env.PORT || 3001;

const productRouter = require('./routes/productRoutes')

//Mongoose / MongoDB
const connectToMongoDB = require("./config/connection");
connectToMongoDB(); //execute connection

//Middleware
app.use(express.json());
app.use(express.urlencoded());


//Routes
app.get('/', (req, res) =>{
    res.send('<h1>📦 Zenith Product API | Landing 📦</h1>')
})

app.use('/api', productRouter)


//Listener
app.listen(port, () => {1
    console.log(`Server is running at http://localhost:${port}`)
})