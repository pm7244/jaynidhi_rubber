const connection = require("../connection");
const { getIP } = require("../controller/clientIP");

const getallinfrastructure = async (req, res) => {
  try {
    const data = await connection.query(
      "select * from infrastructure where status >=0"
    );

    if (data[0].length > 0) {
      res.status(200).json({
        status: true,
        data: data[0],
        message: "data fetch successfully.",
      });
    } else {
      res.status(404).json({
        status: false,
        message: "record not found.",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const getbyidinfrastructure = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(404).json({
        status: false,
        message: "ID not present",
      });
    }

    const data = await connection.query(
      "select * from infrastructure where id=?",
      [id]
    );

    if (data[0][0].id) {
      return res.status(200).json({
        status: true,
        message: data[0],
      });
    } else {
      res.status(500).json({
        status: false,
        error: error.message,
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const createinfrastructure = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const {
      infrastructure_name,
      infrastructure_des,
      infrastructure_image,
      infrastructure_icon,
      status
    } = req.body;

    const [result] = await connection.query(
      `INSERT INTO infrastructure 
      (infrastructure_name, infrastructure_des, infrastructure_image, infrastructure_icon, ip, status)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        infrastructure_name,
        infrastructure_des,
        infrastructure_image,
        infrastructure_icon,
        clientIP,
        status ?? 1
      ]
    );

    res.status(201).json({
      status: true,
      message: "Infrastructure created successfully",
      id: result.insertId
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message
    });
  }
};


const updatebyidinfrastructure = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        status: false,
        message: "ID not found"
      });
    }

    const {
      infrastructure_name,
      infrastructure_des,
      infrastructure_image,
      infrastructure_icon,
      status
    } = req.body;

    const [result] = await connection.query(
      `UPDATE infrastructure SET
        infrastructure_name=?,
        infrastructure_des=?,
        infrastructure_image=?,
        infrastructure_icon=?,
        status=?,
        ip=?,
        updated_at=NOW()
      WHERE id=?`,
      [
        infrastructure_name,
        infrastructure_des,
        infrastructure_image,
        infrastructure_icon,
        status ?? 1,
        clientIP,
        id
      ]
    );

    if (result.affectedRows) {
      return res.json({
        status: true,
        message: "Infrastructure updated successfully"
      });
    }

    res.status(404).json({
      status: false,
      message: "Invalid ID"
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message
    });
  }
};




const deletebyidinfrastructure = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        status: false,
        message: "Id not present",
      });
    }
    const data = await connection.query(
      "update infrastructure set status=-1 WHERE id=? ",
      [id]
    );


    if (data[0].affectedRows == 1) {
      return res.status(200).json({
        status: true,
        message: "deleted successfully",
      });
    } else {
      return res.status(500).json({
        status: false,
        message: "Failed to delete",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
const updatebyidinfrastructurestatus = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      res.status(404).json({
        status: false,
        message: " ID not present",
      });
    }

    const { status } = req.body;
    const data = await connection.query(
      "UPDATE infrastructure SET status=? WHERE id=? ",
      [status, id]
    );

    if (data[0].changedRows) {
      return res.status(200).json({
        status: true,
        message: "updated successfully",
      });
    } else {
      return res.status(500).json({
        status: false,
        message: "Failed to update",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

module.exports = {
  getallinfrastructure,
  getbyidinfrastructure,
  createinfrastructure,
  updatebyidinfrastructure,
  deletebyidinfrastructure,
  updatebyidinfrastructurestatus,
};
