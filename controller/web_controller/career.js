const connection = require("../../connection");

const getAllCareer = async (req, res) => {
  try {
    const [career] = await connection.query(
       "SELECT * FROM web_career WHERE status=1"
    );

    const [web_service] = await connection.query(
      `SELECT title, slug FROM service WHERE status=1`
    );

    const [address] = await connection.query(
      "SELECT * FROM address WHERE status=1"
    );

    const [webproduct] = await connection.query(`SELECT product_name, slug FROM product WHERE status=1`);
    
        const [webbrand] = await connection.query(`SELECT brand_name, slug FROM brand WHERE status=1`);
    
    const [social_links] = await connection.query("SELECT * FROM social_links WHERE status = 1");
    
       const [footer] = await connection.query(`SELECT * FROM web_footer WHERE status=1`);
       const [store_setting] = await connection.query(`SELECT * FROM store_setting WHERE status=1`); 

    // Render the EJS page and pass data
    res.render("career", {
      title: "Career",
      career: career.length > 0 ? career : null,
      web_service,
      webbrand,
      social_links,
      webproduct,
      // address,
      footer: footer.length > 0 ? footer[0] : null,
      address: address.length > 0 ? address : null,
       store_setting,
    });

  } catch (error) {
    res.status(500).send("Server Error: " + error.message);
  }
};

module.exports = {
  getAllCareer,
};



// const getAllCareer = async (req, res) => {
//     try {
//         const [career] = await connection.query("select * from web_career where status=1");
//         const [address]= await connection.query("select * from address where status=1");

//         if (career.length > 0 || address.length >0) {

//             res.status(200).json({
//                 career: career,
//                 address :address
//             })

//         } else {

//             res.status(404).json({
//                 message: "Record Not Found"
//             })
//         }
//     } catch (error) {

//         res.status(500).json({
//             message: error.message
//         })

//     }
// }

// module.exports ={
//     getAllCareer
// }