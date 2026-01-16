# 📦 Zenith Product API 📦 | Backend

A project focused on building robust and scalable API to manage product inventory. The maint task is to design and build a RESTful API from the ground up using Node.js, Express, and Mongoose. The API must handle all fundamental CRUD operations and include advanced features like filtering, sorting, and pagination to manage a large and complex product catalog.

## Module 13: SBA | Build a Product API

## Overview
Users Must be able to do the following:

- Create new products, following the schema, via the /api/products endpoint
- View a specific product, via the /api/products/:id endpoint
- View all products, via the /api/products endpoint & View all products matching queries such as :
    - Sorting by Price `?sortBy=price_asc ` OR `?sortBy=price_desc`
    - Show by Category `?category=Kids%20Clothing`
    - Show by min/max price `?maxPrice=50 ` OR `?minPrice=10`
    - Show by page: `?page=1&limit=4` where page is the page you require and limit is the amount of products to appear on said page.

- Edit products, via the /api/products/:id
- Delete products, via the /api/products/:id

*Note for use reminder: :id must be replaced by the actual `_id` of the product. TO get an id visit the `/api/products` of the host server. It will show all products with their ids. *

### GitHub Link


## How to Use
1.  Clone the repository or Download the ZIP file and extract the files.
2.  Open the file in Visual Studio Code.
3.  Open the Terminal using Ctrl + ~
4.  `cd` into the directory 'zenith-product-api' in the terminal. Like so: 
    `cd zenith-product-api`

    **Ensure NPM is is installed for the project to run:** 

      inside the terminal window run `npm i` to install npm
5.  Create a `.env` file in the root directory/folder ( zenith-product-api ). And add in your personal connection string from [MongoDB]( https://www.mongodb.com) in the following format `MONGO_URI=your_connection_string_goes_here/zenith_products` *(It will work, the ping will occur to your admin database)*

6.  (Once NPM is indeed installed in the project file directory, you'll see a node modules folder) Run the project using `node server.js` in the terminal. You can also use `npm run dev` (Nodemon is installed)

7.  You should see a message appear. Follow the link: "http://localhost:3000/"

### Testing

When you visit the `/api/products` endpoint, there will be no products in the collection by default as your `zenith_products` database was just created. You can either: 

1. Create your own following the Schema within the `Product` model inside MongoDB's zenith_products's product folder. OR

2. You can just upload the premade products (`zenith_products.json`) provided in the `zenith_products_JSON` directory to your MongoDB zenith_products database's product collection for your testing convenience. 

## My process

 1. Initialized repo and npm. Installed all necessary & personally preferenced dev packages (mongoose, express, dotenv, nodemon). Added server.js, .gitignore, and .env files.
 2. Added .env and node_modules to .gitignore
 3. Created basic File Structure.
 4. Created Database Connection inside `config` directory via Mongoose & MongoDB URI
 5. Imported dotEnv, Express, and Mongoose connection function. Created a basic server setup with an express instance and port number.
 6. Established connection with MongoDB via calling the imported conenction function. Added a root route `'/'` and listener. Tested base route and connection via console log, thunderclient, and browser. 
 7. Created Product Schema & compiled schema into model for export. 
 8. Created Product Routes and Product Controllers for route functional logic. Ensured use of `async/await` and `try...catch` for accessing (creating/viewing/editing/deleting books) in the MongoDB database `digital_bookshelf`.
 9. Created fake products via [JSON Editor Online](https://jsoneditoronline.org/). Then uploaded the products into my products collection of my database.
 9. Added middleware and mounted the product router at the base path '/api'
 10. Performed thorough final testing with Thunderclient and the browser. Touch ups and bugfixing.

### Built with

- Node.js
- Express
- MongoDB / Mongoose
- Javascript
- dotenv
- Nodemon

---

### Useful resources

**PerScholas** | MongoDB Fundamentals | Lessons 1-5


## Author

- LinkedIn - [Amanda Ogletree](https://www.linkedin.com/in/amanda-ogletree-a61b60168)