const connection = require("../../connection");

const getAllHome = async (req, res) => {
  try {
    const [home] = await connection.query(
      "SELECT * FROM web_home WHERE status >= 0"
    );
    const [web_slider] = await connection.query(
      "SELECT * FROM web_slider WHERE status = 1"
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
    const [testimonials] = await connection.query(
      "SELECT * FROM testimonial WHERE status >= 0"
    );
    const [address] = await connection.query(
      "SELECT * FROM address WHERE status = 1"
    );
    const [store_setting] = await connection.query(
      "SELECT * FROM store_setting WHERE status = 1"
    );

    const pages = {
      meta_title: home[0]?.meta_title || "",
      meta_des: home[0]?.meta_des || "",
    };

    res.render("home", {
      webfooter,
      address,
      store_setting,
      product_category_menu: allCategories,
      pages,
      home,
      infrastructure,
      product_category,
      product,
      web_slider,
      testimonials,
    });
  } catch (error) {
    console.error("Error in getAllHome:", error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAllHome };