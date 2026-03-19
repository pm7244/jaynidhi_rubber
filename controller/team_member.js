const connection = require("../connection");
const { getIP } = require("../controller/clientIP");



const getAllTeamMembers = async (req, res) => {
  try {
    const [members] = await connection.query(
      "SELECT * FROM team_member WHERE status >= 0"
    );

    if (members.length > 0) {
      res.status(200).json({
        status: true,
        data: members,
        message: "Fetched all team members successfully",
      });
    } else {
      res.status(404).json({
        status: false,
        message: "No team members found",
      });
    }
  } catch (error) {
    console.error("Error fetching team members:", error);
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const getByIdMember = async (req, res) => {
  try {
    const { m_id } = req.params;

    if (!m_id) {
      return res.status(400).json({
        status: false,
        message: "Member ID is required",
      });
    }

    const [member] = await connection.query(
      "SELECT * FROM team_member WHERE m_id = ?",
      [m_id]
    );

    if (member.length > 0) {
      res.status(200).json({
        status: true,
        data: member[0],
        message: "Fetched member successfully",
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Member not found",
      });
    }
  } catch (error) {
    console.error("Error fetching member:", error);
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};
const createmember = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const { name, position, instagram, linkedin, image, status } = req.body;

    const data = await connection.query(
      `INSERT INTO team_member 
      (name, position, instagram, linkedin, image, status) 
      VALUES (?, ?, ?, ?, ?, ?)`,
      [name, position, instagram, linkedin, image, status]
    );

    res.status(200).json({
      status: true,
      data: data[0],
      ip: clientIP,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};


// Update Member
const updateByIdMember = async (req, res) => {
  try {
    const { m_id } = req.params;
    const { name, position, instagram, linkedin, image, status } = req.body;

    if (!m_id) {
      return res.status(400).json({ status: false, message: "Member ID is required" });
    }

    const [result] = await connection.query(
      `UPDATE team_member 
       SET name=?, position=?, instagram=?, linkedin=?, image=?, status=? 
       WHERE m_id=?`,
      [name, position, instagram, linkedin, image, status, m_id]
    );

    if (result.affectedRows > 0) {
      res.status(200).json({ status: true, message: "Member updated successfully" });
    } else {
      res.status(404).json({ status: false, message: "Member not found" });
    }
  } catch (error) {
    res.status(500).json({ status: false, error: error.message });
  }
};

const updatebyidmemberstatus = async (req, res) => {
  const { m_id } = req.params;
  if (!m_id) {
    res.status(200).json({
      status: false,
      message: "ID not found",
    });
  }
  const { status } = req.body;
  const data = await connection.query(
    "UPDATE team_member set status=? where m_id	 = ?",
    [status, m_id	]
  );
  if (data[0].changedRows) {
    res.status(200).json({
      status: true,
      message: "UPDATE data successsfully",
    });
  } else if (data[0].affectedRows === 0) {
    return res.status(404).json({
      status: false,
      message: "Wrong ID",
    });
  } else {
    res.status(404).json({
      status: false,
      message: "failed to update",
    });
  }
};


// Delete Member
const deleteByIdMember = async (req, res) => {
  try {
    const { m_id } = req.params;

    if (!m_id) {
      return res.status(400).json({ status: false, message: "Member ID is required" });
    }

    const [result] = await connection.query(
      "UPDATE team_member SET status = -1 WHERE m_id = ?",
      [m_id]
    );

    if (result.affectedRows > 0) {
      res.status(200).json({ status: true, message: "Member deleted successfully" });
    } else {
      res.status(404).json({ status: false, message: "Member not found" });
    }
  } catch (error) {
    res.status(500).json({ status: false, error: error.message });
  }
};


module.exports = {
  getAllTeamMembers,
  getByIdMember,
 updateByIdMember,
  deleteByIdMember,
  createmember,
  updatebyidmemberstatus,

};
