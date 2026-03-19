const connection = require("../../connection");

const getAllProductDetail = async (req, res) => {
  try {
    const [rows] = await connection.query(
      "SELECT * FROM web_contact WHERE status=1"
    );

    const [address] = await connection.query(
      "SELECT * FROM address WHERE status=1"
    );

    const [web_footer] = await connection.query(`SELECT * FROM web_footer WHERE status=1`);
    const [store_setting] = await connection.query(`SELECT * FROM store_setting WHERE status=1`);
    const [social_links] = await connection.query("SELECT * FROM social_links WHERE status = 1");

    // Render the EJS page and pass data
    res.render("product_detail", {
      title: "Contact",
      social_links,
      contact: rows.length > 0 ? rows[0] : null,
      address: address.length > 0 ? address : null,
      footer: web_footer.length > 0 ? web_footer[0] : null,
      store_setting: store_setting.length > 0 ? store_setting : null,
    });

  } catch (error) {
    res.status(500).send("Server Error: " + error.message);
  }
};

module.exports = {
  getAllProductDetail,
};




