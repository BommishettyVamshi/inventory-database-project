const pool = require("../db/connection");

const createSupplier = async (req, res) => {
  try {
    const { name, city } = req.body;
    const dbResult = await pool.query(
      "INSERT INTO suppliers (name, city) values ($1,$2) RETURNING *",
      [name, city],
    );
    res.status(201).json({
      message: "Supplier successfully created",
      data: dbResult.rows[0],
    });
  } catch (error) {
    console.log("error creating supplier: ", error);
    res.status(500).json({ error: error });
  }
};

module.exports = {
  createSupplier,
};
