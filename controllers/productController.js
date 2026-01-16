const Product = require("../models/Product");

async function createProduct(req, res) {
  try {
    const newProduct = await Product.create(req.body);
    console.log("Created new Product.");
    res.status(201).json(newProduct);
  } catch (error) {
    console.error("[ Error creating new product ] ", error.message);
    res
      .status(400)
      .json({
        error:
          "Encountered an error when creating new product. Check URI or formating of request.",
      });
  }
}
async function viewAllProducts(req, res) {
  try {
    const page = parseInt(req.query.page);
    const limit = parseInt(req.query.limit);

    const advancedProductQuery = await Product.find(
     
      req.query.category && req.query.maxPrice ? //both price and category
        {
          category: req.query.category,
          price:  req.query.minPrice && {$gte: req.query.minPrice} || req.query.maxPrice && {$lte: req.query.maxPrice}
        } :
        req.query.category ? //just category
          { category: req.query.category } :

          req.query.maxPrice || req.query.minPrice ?  //just price
            { price: req.query.minPrice && { $gte: req.query.minPrice } || req.query.maxPrice && { $lte: req.query.maxPrice } } :

            {} //find all when no category or price queries
    )
      .sort( { price: req.query.sortBy === "price_asc" ? 1  : -1 , category: 1} )
      .skip((page - 1) * limit)
      .limit(limit)

      console.log(req.query.sortBy)
    res.json([advancedProductQuery])

  } catch (error) {
    console.error('[ Error with Advanced Product Query ] Cannot find product matching queries specified. Check the url.');
    res.status(404).json({ message: 'Failed to find product(s) matching advanced query.' });
  }
}
async function viewProduct(req, res) {
  try {
    const foundProduct = await Product.findById(req.params.id)
    res.json(foundProduct)
  } catch (error) {
    console.error('[ Error locating product ] Ensure product ID provided exist.');
    res.status(404).json({ message: `Could not find product of ID ${req.params.id}` });
  }
}
async function editProduct(req, res) {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(updatedProduct)
  } catch (error) {
    console.error('[ Error editing product ] Ensure product ID provided exist before editing.');
    res.status(404).json({ message: `Failed to locate & edit product ${req.params.id}.` });
  }
}
async function deleteProduct(req, res) {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id)
    if (deletedProduct) {
      console.log('Product Deleted.')
      res.json({ message: `Successfully deleted product ${req.params.id}` })
    }
  } catch (error) {
    console.error('[ Error deleting product ] Ensure product ID provided exist before deletion.');
    res.status(404).json({ message: `Failed to locate ${req.params.id}.` });
  }
}

module.exports = {
  createProduct,
  viewAllProducts,
  viewProduct,
  editProduct,
  deleteProduct
}