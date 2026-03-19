const connection = require("../connection");
const { getIP } = require("./clientIP");

// ===================================================================
// GET ALL category
const getallcategory = async (req, res) => {
  try {
    const [data] = await connection.query(
      `SELECT 
         pc.*,
         GROUP_CONCAT(p.product_name SEPARATOR ', ') as product_names
       FROM product_category pc
       LEFT JOIN product_category_map pcm 
         ON pc.category_id = pcm.category_id
       LEFT JOIN product p 
         ON pcm.product_id = p.product_id
       WHERE pc.status >= 0
       GROUP BY pc.category_id`
    );

    if (data.length > 0) {
      res.status(200).json({
        status: true,
        data: data
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Record not found"
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message
    });
  }
};
const getbyidcategory = async (req, res) => {
  try {
    const { category_id } = req.params;

    if (!category_id) {
      return res.status(400).json({
        status: false,
        message: "Category id not provided"
      });
    }

    const [data] = await connection.query(
      `SELECT 
         pc.*,
         GROUP_CONCAT(p.product_name SEPARATOR ', ') as product_names
       FROM product_category pc
       LEFT JOIN product_category_map pcm 
         ON pc.category_id = pcm.category_id
       LEFT JOIN product p 
         ON pcm.product_id = p.product_id
       WHERE pc.category_id = ?
       GROUP BY pc.category_id`,
      [category_id]
    );

    if (data.length > 0) {
      res.status(200).json({
        status: true,
        data: data[0]
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Record not found"
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message
    });
  }
};



// ===================================================================
// CREATE category
// ===================================================================
const createcategory = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const {
      product_id,
      cat_name,
      short_des,          
      cat_des,            
      product_cat_slug,
      sort_order,
      cat_image,
      banner_image,
      banner_details_image,
      cat_title,
      cat_materials,
      cat_industries,
      cat_size,
      status,
      meta_title,
      meta_des
    } = req.body;

    const [data] = await connection.query(
      `INSERT INTO product_category 
       (
         product_id,
         cat_name,
         short_des,
         cat_des,
         product_cat_slug,
         sort_order,
         cat_image,
         banner_image,
         banner_details_image,
         cat_title,
         cat_materials,
         cat_industries,
         cat_size,
         status,
         meta_title,
         meta_des,
         ip
       )
       VALUES ( ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ? )`,
      [
        product_id,
        cat_name,
        short_des,
        cat_des,
        product_cat_slug,
        sort_order,
        cat_image,
        banner_image,
        banner_details_image,
        cat_title,
        cat_materials,
        cat_industries,
        cat_size,
        status,
        meta_title,
        meta_des,
        clientIP
      ]
    );

    res.status(200).json({
      status: true,
      message: "Category added successfully",
      category_id: data.insertId,
      ip: clientIP
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message
    });
  }
};

// ===================================================================
// UPDATE category

const updatebyidcategory = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { category_id } = req.params;

    if (!category_id) {
      return res.status(400).json({
        status: false,
        message: "Category ID not provided"
      });
    }

    const {
      product_id,
      cat_name,
      short_des,         
      cat_des,           
      product_cat_slug,
      sort_order,
      cat_image,
      banner_image,
      banner_details_image,
      cat_title,
      cat_materials,
      cat_industries,
      cat_size,
      status,
      meta_title,
      meta_des
    } = req.body;

    const [result] = await connection.query(
      `UPDATE product_category SET
        product_id=?,
        cat_name=?,
        short_des=?,
        cat_des=?,
        product_cat_slug=?,
        sort_order=?,
        cat_image=?,
        banner_image=?,
        banner_details_image=?,
        cat_title=?,
        cat_materials=?,
        cat_industries=?,
        cat_size=?,
        status=?,
        meta_title=?,
        meta_des=?,
        ip=?
       WHERE category_id=?`,
      [
        product_id,
        cat_name,
        short_des,
        cat_des,
        product_cat_slug,
        sort_order,
        cat_image,
        banner_image,
        banner_details_image,
        cat_title,
        cat_materials,
        cat_industries,
        cat_size,
        status,
        meta_title,
        meta_des,
        clientIP,
        category_id
      ]
    );

    if (result.affectedRows > 0) {
      res.status(200).json({
        status: true,
        message: "Category updated successfully",
        ip: clientIP
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Category not found"
      });
    }

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message
    });
  }
};


// ===================================================================
// DELETE category
// ===================================================================
const deletebyidcategory = async (req, res) => {
  try {
    const { category_id } = req.params;
    if (!category_id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const [data] = await connection.query(
      "UPDATE product_category SET status=-1 WHERE category_id=?",
      [category_id]
    );

    if (data.affectedRows) {
      res.status(200).json({
        status: true,
        message: "Deleted successfully",
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Wrong ID",
      });
    }

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// ===================================================================
// UPDATE category STATUS
// ===================================================================
const updatebyidcategorystatus = async (req, res) => {
  try {
    const { category_id } = req.params;

    if (!category_id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const { status } = req.body;

    const [data] = await connection.query(
      "UPDATE product_category SET status=? WHERE category_id=?",
      [status, category_id]
    );

    if (data.changedRows) {
      return res.json({
        status: true,
        message: "Status updated successfully",
      });
    } else if (data.affectedRows === 0) {
      return res.status(404).json({
        status: false,
        message: "Wrong ID",
      });
    } else {
      return res.json({
        status: false,
        message: "Failed to update",
      });
    }
  } catch (error) {
    res.json({
      error: error.message,
    });
  }
};

// ===================================================================
module.exports = {
  getallcategory,
  getbyidcategory,
  createcategory,
  updatebyidcategory,
  deletebyidcategory,
  updatebyidcategorystatus,
};