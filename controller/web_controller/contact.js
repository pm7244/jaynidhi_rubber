const connection = require("../../connection");

const getAllContact = async (req, res) => {
  try {
    const [contact] = await connection.query(
      "SELECT * FROM web_contact WHERE status=1"
    );

    const [address] = await connection.query(
      "SELECT * FROM address WHERE status=1"
    );
    const [product] = await connection.query(`SELECT * FROM product WHERE status=1`);
        product.forEach(p => {
      try {
        p.category_ids = p.category_id
          ? JSON.parse(p.category_id)
          : [];
      } catch (err) {
        p.category_ids = [];
      }
    });
    
    const [product_category] = await connection.query(`SELECT * FROM product_category WHERE status=1`);
    // all categories for menu
    const [allCategories] = await connection.query(
      "SELECT * FROM product_category WHERE status = 1"
    );
    const pages = {
      meta_title: contact[0].meta_title || "",
      meta_des: contact[0].meta_des || "",
    };
    const [webfooter] = await connection.query(`SELECT * FROM web_footer WHERE status=1`);
    
    const [store_setting] = await connection.query(`select * from store_setting where status=1`);

    // Render the EJS page and pass data
    res.render("contact", {
      webfooter,
      title: "Contact",
            store_setting,
      address,
      pages,
      contact: contact.length > 0 ? contact : null,
      product,
      product_category,
      product_category_menu: allCategories,
      address: address.length > 0 ? address : null,
      //  store_setting,
    });

  } catch (error) {
    res.status(500).send("Server Error: " + error.message);
  }
};

module.exports = {
  getAllContact,
};



