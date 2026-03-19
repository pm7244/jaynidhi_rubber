const connection = require("../../connection");
const { getIp } = require("../clientIP");


const parseProductCategories = (products = []) => {
  products.forEach(p => {
    try {
      p.category_ids = p.category_id
        ? JSON.parse(p.category_id)
        : [];
    } catch (e) {
      p.category_ids = [];
    }
  });
};


const getAllproduct = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 17;
    const offset = (page - 1) * limit;

    // total products
    const [[{ total }]] = await connection.query(
      `SELECT COUNT(*) AS total FROM product WHERE status = 1`
    );

    // menu categories
    const [allCategories] = await connection.query(
      `SELECT * FROM product_category WHERE status = 1`
    );

    const [webfooter] = await connection.query(
      `SELECT * FROM web_footer WHERE status = 1`
    );

    const [address] = await connection.query(
      `SELECT * FROM address WHERE status = 1`
    );

    const [store_setting] = await connection.query(
      `SELECT * FROM store_setting WHERE status = 1`
    );

    const [webproduct] = await connection.query(
      `SELECT * FROM web_product WHERE status = 1`
    );

    const totalPages = Math.ceil(total / limit);

    const [product] = await connection.query(
      `SELECT * FROM product WHERE status = 1 LIMIT ? OFFSET ?`,
      [limit, offset]
    );

    /**
     * 🔥 FIXED QUERY
     * product_category.product_id is ARRAY like [1,2,3]
     * so we must use FIND_IN_SET
     */
const [productWithCategory] = await connection.query(`
  -- Get all categories with their associated products
  SELECT 
    pc.category_id,
    pc.cat_name,
    pc.cat_image,
    pc.product_cat_slug,
    pc.sort_order,
    GROUP_CONCAT(DISTINCT p.product_id) as product_ids,
    GROUP_CONCAT(DISTINCT p.product_name) as product_names
  FROM product_category pc
  LEFT JOIN product p 
    ON JSON_CONTAINS(
         p.category_id,
         JSON_ARRAY(pc.category_id)
       )
    AND p.status = 1
  WHERE pc.status = 1
  GROUP BY pc.category_id, pc.cat_name, pc.cat_image, pc.product_cat_slug, pc.sort_order
  ORDER BY pc.sort_order ASC
`);

    const pages = {
      meta_title: webproduct[0]?.meta_title || "",
      meta_des: webproduct[0]?.meta_des || "",
    };

        parseProductCategories(product);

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
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

// const getProductSlug = async (req, res) => {
//   try {
//     const { product_cat_slug } = req.params;

//     // 1️⃣ Get current category
//     const [rows] = await connection.query(
//       `SELECT * 
//        FROM product_category 
//        WHERE product_cat_slug = ? AND status = 1`,
//       [product_cat_slug]
//     );

//     if (rows.length === 0) {
//       return res.status(404).render("product_detail");
//     }

//     const product_category = rows[0];

//     // 2️⃣ ✅ ALL PRODUCTS (KEEP SAME KEY NAME)
//     const [product] = await connection.query(
//       `SELECT * FROM product WHERE status = 1`
//     );

//     // 3️⃣ Categories for menu
//     const [allCategories] = await connection.query(
//       `SELECT * FROM product_category WHERE status = 1`
//     );

//     // 4️⃣ Footer / settings
//     const [webfooter] = await connection.query(
//       `SELECT * FROM web_footer WHERE status = 1`
//     );
//     const [address] = await connection.query(
//       `SELECT * FROM address WHERE status = 1`
//     );
//     const [store_setting] = await connection.query(
//       `SELECT * FROM store_setting WHERE status = 1`
//     );

//     // 5️⃣ Parse JSON fields
//     let materials = [];
//     let industries = [];
//     let size = [];

//     try { materials = JSON.parse(product_category.cat_materials || "[]"); } catch {}
//     try { industries = JSON.parse(product_category.cat_industries || "[]"); } catch {}
//     try { size = JSON.parse(product_category.cat_size || "[]"); } catch {}

//     // 6️⃣ ✅ RELATED CATEGORIES (FROM PRODUCT TABLE)
//     const [relatedCategories] = await connection.query(
//       `
//       SELECT DISTINCT pc.*
//       FROM product_category pc
//       JOIN product p
//         ON JSON_CONTAINS(p.category_id, JSON_ARRAY(pc.category_id))
//       WHERE pc.status = 1
//         AND p.status = 1
//         AND pc.category_id != ?
//       ORDER BY pc.sort_order ASC
//       `,
//       [product_category.category_id]
//     );

//     // 7️⃣ Meta
//     const pages = {
//       meta_title: product_category.meta_title || "",
//       meta_des: product_category.meta_des || "",
//     };

//     // 8️⃣ Render (KEYS NOT CHANGED)
//     res.render("product_detail", {
//       product_category_menu: allCategories,
//       webfooter,
//       store_setting,
//       address,
//       pages,
//       product,              // 👈 unchanged
//       product_category,
//       materials,
//       industries,
//       size,
//       relatedCategories
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: error.message });
//   }
// };

const getProductSlug = async (req, res) => {
  try {
    const { product_cat_slug } = req.params;

    // 1️⃣ Get current category
    const [rows] = await connection.query(
      `SELECT * 
       FROM product_category 
       WHERE product_cat_slug = ? AND status = 1`,
      [product_cat_slug]
    );

    if (rows.length === 0) {
      return res.status(404).render("product_detail");
    }

    const product_category = rows[0];

    // 2️⃣ ALL PRODUCTS
    const [product] = await connection.query(
      `SELECT * FROM product WHERE status = 1`
    );

 
    parseProductCategories(product);

    // 3️⃣ Categories for menu
    const [allCategories] = await connection.query(
      `SELECT * FROM product_category WHERE status = 1`
    );

    // 4️⃣ Footer / settings
    const [webfooter] = await connection.query(
      `SELECT * FROM web_footer WHERE status = 1`
    );
    const [address] = await connection.query(
      `SELECT * FROM address WHERE status = 1`
    );
    const [store_setting] = await connection.query(
      `SELECT * FROM store_setting WHERE status = 1`
    );

    // 5️⃣ Parse JSON fields
    let materials = [];
    let industries = [];
    let size = [];

    try { materials = JSON.parse(product_category.cat_materials || "[]"); } catch {}
    try { industries = JSON.parse(product_category.cat_industries || "[]"); } catch {}
    try { size = JSON.parse(product_category.cat_size || "[]"); } catch {}

    // 6️⃣ ✅ RELATED CATEGORIES (BASED ON SAME PRODUCTS AS CURRENT CATEGORY)
    const [relatedCategories] = await connection.query(
      `
      SELECT DISTINCT pc.*
      FROM product_category pc
      JOIN product p
        ON JSON_CONTAINS(p.category_id, JSON_ARRAY(pc.category_id))
      WHERE pc.status = 1
        AND p.status = 1
        AND pc.category_id != ?
        AND JSON_CONTAINS(p.category_id, JSON_ARRAY(?))
      ORDER BY pc.sort_order ASC
      `,
      [product_category.category_id, product_category.category_id]
    );

    // 7️⃣ Meta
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
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllproduct,
  getProductSlug,
};
