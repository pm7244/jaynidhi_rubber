const express = require("express");
const webRouter = express.Router();

// const home = require("../controller/web_controller/home.js");
const home = require("../controller/web_controller/home.js");
const about = require("../controller/web_controller/about.js");
const contact = require("../controller/web_controller/contact.js");
const career = require("../controller/web_controller/career.js");
const sub_product = require("../controller/web_controller/sub_product.js");
const product_detail = require("../controller/web_controller/product.js");
const product = require("../controller/web_controller/product.js");
const infrastructure = require("../controller/web_controller/infrastructure.js");




webRouter.get("/", home.getAllHome); 
webRouter.get("/about", about.getAllAbout);

webRouter.get("/contact", contact.getAllContact);
webRouter.get("/career", career.getAllCareer);

// webRouter.get("/sub_product", sub_product.getAllSubProduct);
// webRouter.get("/sub_product/:slug",sub_product.getsubProductSlug);

webRouter.get("/infrastructure", infrastructure.getAllInfrastructure);
// webRouter.get("/product_detail", product_detail.getProductSlug);

webRouter.get("/products", product.getAllproduct);
webRouter.get("/products/:product_cat_slug",product.getProductSlug)

module.exports = webRouter;