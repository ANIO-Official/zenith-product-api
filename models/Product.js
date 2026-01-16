const mongoose = require("mongoose");
const { Schema } = mongoose;

//Structure Schema with Validation
const productSchema = new Schema({
  name: {
    type: String,
    required: [true, "Name of product is required"],
  },
  description: {
    type: String,
    required: [true, "Description of product is required"],
  },
  price: {
    type: Number,
    required: true,
    min: [0.01, 'Must be greater than 0.']
  },
  category: {
    type: String,
    required: [true, "Category of product is required"]
  },
  inStock: {
    type: Boolean,
    default: true,
  },
  tags :{
    type: [String],
    enum: {
        values: [
            "kids",
            "teens",
            "adults",
            "blue",
            "green",
            "red",
            "yellow",
            "purple",
            "orange",
            "pink",
            "white",
            "black",
            "brown",
            "graphic",
            "multi-colored"
        ],
         message: "{VALUE} is not a supported tag.",
    }
  },
  createAt : {
    type: Date,
    default: Date.now()
  }
});

//Compile and Export
const Product = mongoose.model('Product', productSchema);
module.exports = Product