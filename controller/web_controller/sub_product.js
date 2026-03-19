const connection = require("../../connection");
const { getIp } = require("../clientIP");

// ==========================================================
// GET ALL PRODUCT PAGE
const getAllproduct = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;   
    const limit = 6;                             
    const offset = (page - 1) * limit;

    const [[{ total }]] = await connection.query(
      `SELECT COUNT(*) AS total FROM product WHERE status = 1`
    );



const [webproduct] = await connection.query("SELECT * FROM web_product WHERE status = 1");

    const totalPages = Math.ceil(total / limit);

    const [products] = await connection.query(
      `SELECT * FROM product WHERE status = 1 LIMIT ? OFFSET ?`,
      [limit, offset]
    );

       const [product_category] = await connection.query(`SELECT * FROM product_category WHERE status=1`);

    // Get product_category rows with their parent product_name
    // product_category.product_id => product.product_id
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

    res.render("products", {
      webproduct,
      products,
      productWithCategory,
      currentPage: page,
      totalPages,
      product_category,     
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ==========================================================
// ==========================================================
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

    // Render the page with all required data
    res.render("product_detail", {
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
