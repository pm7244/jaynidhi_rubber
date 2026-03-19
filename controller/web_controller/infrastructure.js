const connection = require("../../connection");

const getAllInfrastructure = async (req, res) => {
  try {
    const [web_infrastructure] = await connection.query(
      "SELECT * FROM web_infrastructure WHERE status = 1"
    );
    const [infrastructure] = await connection.query(
      "SELECT * FROM infrastructure WHERE status = 1"
    );

    const [product] = await connection.query(
      "SELECT * FROM product WHERE status = 1"
    );

  
    product.forEach(p => {
      try {
        p.category_ids = p.category_id
          ? JSON.parse(p.category_id)
          : [];
      } catch (err) {
        p.category_ids = [];
      }
    });

    const [product_category] = await connection.query(
      "SELECT * FROM product_category WHERE status = 1"
    );
    const [allCategories] = await connection.query(
      "SELECT * FROM product_category WHERE status = 1"
    );

    const [webfooter] = await connection.query(
      "SELECT * FROM web_footer WHERE status = 1"
    );
    const [store_setting] = await connection.query(
      "SELECT * FROM store_setting WHERE status = 1"
    );
    const [address] = await connection.query(
      "SELECT * FROM address WHERE status = 1"
    );

    const pages = {
      meta_title: web_infrastructure[0]?.meta_title || "",
      meta_des: web_infrastructure[0]?.meta_des || "",
    };

    res.render("infrastructure", {
      address,
      webfooter,
      product_category_menu: allCategories,
      pages,
      web_infrastructure,
      infrastructure,
      product,
      product_category,
      store_setting
    });

  } catch (error) {
    console.error("Error in getAllInfrastructure:", error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAllInfrastructure };