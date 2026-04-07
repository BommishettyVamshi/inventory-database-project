const pool = require("../db/connection");

const getSupplierById = async (supplierId) => {
  try {
    if (!supplierId || isNaN(supplierId)) {
      throw new Error("Invalid supplier Id");
    }

    const result = await pool.query("SELECT * from suppliers where id= $1", [
      supplierId,
    ]);

    console.log("resutl row in getSupplierById: ", result.rows);

    if (result.rows.length === 0) return null;
    return result.rows[0];
  } catch (error) {
    console.log("Error in getSupplierById: ",error.message);
    throw error;
  }
};

const createInventory = async (req, res) => {
  try {
    const { supplierId, productName, quantity, price } = req.body;
    const quantityNum = Number(quantity);
    const priceNum = Number(price);
    if (quantityNum < 0) {
      res
        .status(400)
        .json({ error: "Quantity must be greater than or equal to 0" });
    }
    if (priceNum <= 0) {
      res.status(400).json({ error: "Price must be greater than 0" });
    }

    const supplier = await getSupplierById(supplierId);

    if (!supplier) {
      res.status(400).json({ error: "Invalid supplier_id" });
    }

    const dbResult = await pool.query(
      "INSERT INTO inventory (supplier_id, product_name, quantity, price) values($1, $2, $3, $4) RETURNING *",
      [supplierId, productName, quantityNum, priceNum],
    );

    res
      .status(201)
      .json({
        message: "Inventory successfully created",
        data: dbResult.rows[0],
      });
  } catch (error) {
    console.log("internal server error: ", error);
    res.status(500).json({ error: error.message });
  }
};

const getInventory = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT s.id, s.name, SUM(i.quantity* i.price) AS total_inventory_value
             FROM suppliers s
             JOIN inventory i ON s.id= i.supplier_id
             GROUP BY s.id, s.name
             ORDER BY total_inventory_value DESC
        `,
    );

    res.status(200).json({ data: result.rows });
  } catch (error) {
    console.log("Internal server error: ", error);
    res.status(500).json({ error: error });
  }
};

module.exports = {
  createInventory,
  getInventory,
};
