const express = require("express");
const router = express.Router();

const middleware = require("../middleware/auth.js");
const filemanager = require("../controller/filemanager.js");
const testimonial = require("../controller/testimonial.js");
const enquiries = require("../controller/enquiries.js");
const infrastructure = require("../controller/infrastructure.js");
const product = require("../controller/products.js");
const category = require("../controller/category.js");

const webinfrastructure = require("../controller/web_infrastructure.js");


const about = require("../controller/web_about.js");
const webproduct = require("../controller/web_product.js");
const webcontact = require("../controller/web_contact.js");
const cropperLogic = require("../controller/cropper.js");
const connection = require("../connection.js");
///////////////////////////////////////////
const home = require("../controller/web_home.js");
const users = require("../controller/users.js");
const store_setting = require("../controller/store_setting.js");
const slider = require("../controller/slider.js");
const address = require("../controller/address.js");
const webfooter = require("../controller/web_footer.js");


const webcareer = require("../controller/web_career.js");







//authentication
router.post("/register", middleware.register);
router.post("/login", middleware.login);
router.get("/logout", middleware.logout);

//address
router.get("/getalladdress", address.getalladdress);
router.get("/getbyidaddress/:address_id", address.getbyidaddress);
router.post("/createaddress", address.createaddress);
router.put("/updatebyidaddress/:address_id?", address.updatebyidaddress);
router.put("/updateaddress-status/:address_id",address.updatebyidaddressstatus);
router.delete("/deletebyidaddress/:address_id", address.deletebyidaddress);   


//enquiries
router.get("/getallenquiries", enquiries.getallEnquiry);
router.get("/getbyidenquiries/:enquiry_id", enquiries.getbyidenquiries);
router.post("/createenquiries", enquiries.createenquiries);
router.put("/updatebyidenquiries/:enquiry_id?", enquiries.updatebyidenquiries);
router.put("/updateenquiriesstatus/:enquiry_id?", enquiries.updatebyidenquirystatus );
router.delete("/deletebyidenquiries/:enquiry_id", enquiries.deletebyidenquiries );

//job_inquiry
// router.get("/getalljob", job.getalljob);
// router.get("/getbyidjob/:job_id", job.getbyidjob);
// router.post("/createjob", job.upload.single("resume"), job.createjob); 
// router.put("/updatebyidjob/:job_id?", job.upload.single("resume"), job.updatebyidjob); 
// router.put("/updatejob-status/:job_id", job.updatebyidjobstatus);
// router.delete("/deletebyidjob/:job_id", job.deletebyidjob);

//category
router.get("/getallcategory", category.getallcategory);
router.get("/getbyidcategory/:category_id", category.getbyidcategory);
router.post("/createcategory", category.createcategory);
router.put("/updatebyidcategory/:category_id?", category.updatebyidcategory);
router.put("/status/:category_id", category.updatebyidcategorystatus);
router.delete("/deletebyidcategory/:category_id", category.deletebyidcategory);


//product
router.get("/getallproduct", product.getallproduct);
router.get("/getbyidproduct/:product_id", product.getbyidproduct);
router.post("/createproduct", product.createproduct);
router.put("/updatebyidproduct/:product_id?", product.updatebyidproduct);
router.put("/status/:product_id", product.updatebyidproductstatus);
router.delete("/deletebyidproduct/:product_id", product.deletebyidproduct);

//web_product
router.get('/getallwebproduct',webproduct.getallwebproduct);
router.get('/getbyidwebproduct/:id',webproduct.getbyidwebproduct);
router.post('/createwebproduct',webproduct.createwebproduct);
router.put('/updatebyidwebproduct/:id?',webproduct.updatebyidwebproduct);
router.put('/updatewebproduct-status/:id',webproduct.updatebyidwebproductstatus);
router.delete('/deletebyidwebproduct/:id',webproduct.deletebyidwebproduct);

//store_setting
router.get("/getallstore_setting", store_setting.getallstore_setting);
router.get("/getbyid-store_setting/:store_id",store_setting.getbyidstore_setting);
router.post("/create-store_setting", store_setting.createstore_setting);
router.put("/update-store_setting/:store_id", store_setting.updatebyidstore_setting);
router.put("/status-store_setting/:store_id",store_setting.updatebyidstore_settingstatus);
router.delete("/delete-store_setting/:store_id",store_setting.deletebyidstore_setting);

//users
router.get("/getallusers", users.getallusers);
router.get("/getbyidusers/:id", users.getbyidusers);
router.post("/createusers", users.createusers);
router.put("/updatebyidusers/:id?", users.updatebyidusers);
router.put("/updateuser-status/:id?", users.updatebyidassociateuserstatus);
router.delete("/deletebyidusers/:id", users.deletebyidusers);


//web_about
router.get("/getallabout", about.getallabout);
router.get("/getbyidabout/:id", about.getbyidabout);
router.post("/createabout", about.createabout);
router.put("/updatebyidabout/:id?", about.updatebyidabout);
router.put("/updateabout-status/:id", about.updatebyidaboutstatus);
router.delete("/deletebyidabout/:id", about.deletebyidabout);


//web_contact
router.get("/getallcontact", webcontact.getallwebcontact);
router.get("/getbyidcontact/:c_id", webcontact.getbyidwebcontact);
router.post("/createcontact", webcontact.createwebcontact);
router.put("/updatebyidcontact/:c_id?", webcontact.updatebyidwebcontact);
router.put("/updatecontact-status/:c_id", webcontact.updatebyidwebcontactstatus);
router.delete("/deletebyidcontact/:c_id", webcontact.deletebyidwebcontact);




//web_footer
router.get("/getallfooter", webfooter.getallwebfooter);
router.get("/getbyidfooter/:id", webfooter.getbyidwebfooter);
router.post("/createfooter", webfooter.createwebfooter);
router.put("/updatebyidfooter/:id?", webfooter.updatebyidwebfooter);
router.put("/updatefooter-status/:id", webfooter.updatebyidwebfooterstatus);
router.delete("/deletebyidfooter/:id", webfooter.deletebyidwebfooter);


//web_home
router.get("/getallhome", home.getallhome);
router.get("/getbyidhome/:home_id", home.getbyidhome);
router.post("/createhome", home.createhome);
router.put("/updatebyidhome/:home_id?", home.updatebyidhome);
router.put("/updatehome-status/:home_id", home.updatebyidhomestatus);
router.delete("/deletebyidhome/:home_id", home.deletebyidhome);



//web_slider
router.get("/getallslider", slider.getallslider);
router.get("/getbyidslider/:slider_id", slider.getbyidslider);
router.post("/createslider", slider.createslider);
router.put("/updatebyidslider/:slider_id?", slider.updatebyidslider);
router.put("/updateslider-status/:slider_id", slider.updatebyidsliderstatus);
router.delete("/deletebyidslider/:slider_id", slider.deletebyidslider);

//infrastructure_links
router.get("/getallinfrastructure", infrastructure.getallinfrastructure);
router.get("/getbyidinfrastructure/:id", infrastructure.getbyidinfrastructure);
router.post("/createinfrastructure", infrastructure.createinfrastructure);
router.put("/updatebyidinfrastructure/:id", infrastructure.updatebyidinfrastructure);
router.put("/updatebyidinfrastructure-status/:id", infrastructure.updatebyidinfrastructurestatus);
router.delete("/deletebyidinfrastructure/:id", infrastructure.deletebyidinfrastructure);



//webinfrastructure
router.get("/getallwebinfrastructure", webinfrastructure.getallwebinfrastructure);
router.get("/getbyidwebinfrastructure/:id", webinfrastructure.getbyidwebinfrastructure);
router.post("/createwebinfrastructure", webinfrastructure.createwebinfrastructure);
router.put("/updatebyidwebinfrastructure/:id?", webinfrastructure.updatebyidwebinfrastructure);
router.put("/updatewebinfrastructure-status/:id", webinfrastructure.updatebyidwebinfrastructurestatus);
router.delete("/deletebyidwebinfrastructure/:id", webinfrastructure.deletebyidwebinfrastructure);


 //filemanager
router.get("/get-files/:directory(*)", filemanager.fetchAllFiles);
router.post("/create-directory/:directory(*)", filemanager.createDirectory);
router.post("/upload-file/:directory(*)", filemanager.uploadFile);
router.delete("/delete-directory/:directory(*)", filemanager.deleteDirectory);
router.delete("/delete-all/:directory(*)", filemanager.deleteAll);

//image-cropper
router.get("/transform/:filename(*)", cropperLogic.cropperLogic);




// webcareer
router.get("/getallwebcareer",webcareer.getallwebcareer);
router.get("/getbyidwebcareer/:c_id",webcareer.getbyidwebcareer);
router.post("/createwebcareer",webcareer.createwebcareer);
router.put("/updatebyidwebcareer/:c_id?",webcareer.updatebyidwebcareer);
router.put("/updatewebcareer-status/:c_id",webcareer.updatebyidwebcareerstatus);
router.delete("/deletebyidwebcareer/:c_id",webcareer.deletebyidwebcareer);


//testimonial
router.get("/getalltestimonial", testimonial.getalltestimonial);
router.get("/getbyidtestimonial/:testimonial_id",testimonial.getbyidtestimonial);
router.post("/createtestimonial", testimonial.createtestimonial);
router.put("/updatebyidtestimonial/:testimonial_id?",testimonial.updatebyidtestimonial);
router.put("/updatebyidtestimonial-status/:testimonial_id?",testimonial.updatebyidenquirytestimonialstatus);
router.delete( "/deletebyidtestimonial/:testimonial_id",testimonial.deletebyidtestimonial);


module.exports = router;