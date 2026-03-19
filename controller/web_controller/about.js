const connection = require("../../connection");
const { getIp } = require("../clientIP");

const getAllAbout = async (req, res) => {
  try {
    const [testimonials] = await connection.query(
      `SELECT * FROM testimonial WHERE status >= 0`
    );
    const [webfooter] = await connection.query(`SELECT * FROM web_footer WHERE status=1`);
    const [address] = await connection.query(`SELECT * FROM address WHERE status=1`);
    const [product] = await connection.query(`SELECT * FROM product WHERE status=1`);
    const [product_category] = await connection.query(`SELECT * FROM product_category WHERE status=1`);
    const [allCategories] = await connection.query("SELECT * FROM product_category WHERE status = 1");
    const [home] = await connection.query(`SELECT * FROM web_home WHERE status=1`);
    const [about] = await connection.query(`SELECT * FROM web_about WHERE status=1`);
            const [store_setting] = await connection.query(`select * from store_setting where status=1`);

    const pages = {
      meta_title: about[0].meta_title,
      meta_des: about[0].meta_des || "",
    };

// product fetch ke baad
product.forEach(p => {
  p.category_ids = p.category_id
    ? JSON.parse(p.category_id)
    : [];
});

    res.render("about", {
      pages,
      webfooter,
      store_setting,
      about: about.length > 0 ? about : null,
      product,
      product_category,
      product_category_menu: allCategories,
      address,
      home,
      testimonials,

    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  getAllAbout,
};
