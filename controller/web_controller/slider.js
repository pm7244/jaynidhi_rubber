const connection = require("../../connection");
const { getIp } = require("../clientIP");


const getAllproduct = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 17;
    const offset = (page - 1) * limit;

    const [[{ total }]] = await connection.query(
      `SELECT COUNT(*) AS total FROM product WHERE status = 1`
    );
    const [allCategories] = await connection.query(
      "SELECT * FROM product_category WHERE status = 1"
    );

    const [webfooter] = await connection.query(`SELECT * FROM web_footer WHERE status=1`);
    const [address] = await connection.query(`SELECT * FROM address WHERE status=1`);
        const [store_setting] = await connection.query(`select * from store_setting where status=1`);



    const [webproduct] = await connection.query("SELECT * FROM web_product WHERE status = 1");

    const totalPages = Math.ceil(total / limit);

    const [product] = await connection.query(
      `SELECT * FROM product WHERE status = 1 LIMIT ? OFFSET ?`,
      [limit, offset]
    );

    const [product_category] = await connection.query(`SELECT * FROM product_category WHERE status=1`);

    const [productWithCategory] = await connection.query(
      `SELECT 
        pc.category_id,
        pc.cat_name,
        pc.cat_image,
        pc.product_id,
        p.product_name
       FROM product_category pc
       INNER JOIN product p ON p.product_id = pc.product_id
       WHERE pc.status = 1
       ORDER BY pc.sort_order ASC`
    );

    const pages = {
      meta_title: webproduct[0].meta_title,
      meta_des: webproduct[0].meta_des || "",
    };


    res.render("products", {
      product_category_menu: allCategories,
      address,
      store_setting,
      pages,
      webfooter,
      webproduct,
      product,
      productWithCategory,
      currentPage: page,
      totalPages,
      product_category,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const getProductSlug = async (req, res) => {
  try {
    const { product_cat_slug } = req.params;

    // Get main product category
    const [rows] = await connection.query(
      "SELECT * FROM product_category WHERE product_cat_slug = ? AND status = 1",
      [product_cat_slug]
    );


    if (rows.length === 0) {
      return res.status(404).render("product_detail");
    }

    const product_category = rows[0];

    // Get all products (if needed for page)
    const [product] = await connection.query(
      "SELECT * FROM product WHERE status = 1"
    );

    // all categories for menu
    const [allCategories] = await connection.query(
      "SELECT * FROM product_category WHERE status = 1"
    );

    const [webfooter] = await connection.query(`SELECT * FROM web_footer WHERE status=1`);
    const [address] = await connection.query(`SELECT * FROM address WHERE status=1`);
            const [store_setting] = await connection.query(`select * from store_setting where status=1`);



    // Parse materials
    let materials = [];
    try {
      materials = JSON.parse(product_category.cat_materials);
    } catch (e) {
      materials = [];
    }

    // Parse industries
    let industries = [];
    try {
      industries = JSON.parse(product_category.cat_industries);
    } catch (e) {
      industries = [];
    }

    // Parse size
    let size = [];
    try {
      size = JSON.parse(product_category.cat_size);
    } catch (e) {
      size = [];
    }

    // Parse related categories (stored as JSON array in DB)
    let related_cat = [];
    try {
      related_cat = JSON.parse(product_category.related_cat || "[]");
    } catch (e) {
      related_cat = [];
    }

    // Fetch related categories dynamically
    let relatedCategories = [];
    if (related_cat.length > 0) {
      [relatedCategories] = await connection.query(
        `SELECT * FROM product_category 
         WHERE category_id IN (?) AND status = 1 
         ORDER BY sort_order ASC`,
        [related_cat]
      );
    }

    const pages = {
      meta_title: product_category.meta_title || "",
      meta_des: product_category.meta_des || "",
    };



    res.render("product_detail", {
      product_category_menu: allCategories,
      webfooter,
      store_setting,
      address,
      pages,
      product,
      product_category,
      materials,
      industries,
      size,
      relatedCategories
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllproduct,
  getProductSlug,
};
