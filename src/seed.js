const pool = require("./db/connection");

const seeDB = async () => {
  try {
    console.log("Database seeding started...");

    // atleast two suppliers and inventories
    const suppliersData = [
      {
        id: 1,
        name: "Ashok",
        city: "Heyderabad",
      },
      {
        id: 2,
        name: "Rajesh",
        city: "Benguluru",
      },
    ];

    const inventoryData = [
      {
        id: 1,
        supplierId: 1,
        productName: "Laptop",
        quantity: 1,
        price: 20000,
      },
      {
        id: 2,
        supplierId: 1,
        productName: "Smart Tv",
        quantity: 1,
        price: 40000,
      },
      {
        id: 3,
        supplierId: 2,
        productName: "Chair",
        quantity: 1,
        price: 2000,
      },
      {
        id: 4,
        supplierId: 2,
        productName: "Sofa",
        quantity: 2,
        price: 10000,
      },
    ];

    for (const supplier of suppliersData) {
      const result = await pool.query(
        "INSERT INTO suppliers (name, city) values ($1,$2) RETURNING *",
        [supplier.name, supplier.city],
      );
      console.log(result.rows[0]);
    }

    for (const inventory of inventoryData) {
      const result = await pool.query(
        "INSERT INTO inventory (supplier_id, product_name, quantity, price) values($1,$2,$3,$4) RETURNING *",
        [
          inventory.supplierId,
          inventory.productName,
          inventory.quantity,
          inventory.price,
        ],
      );
      console.log(result.rows[0]);
    }

    console.log("Database seeded successfully.");
  } catch (error) {
    console.log("error: ", error);
  } finally {
    await pool.end();
  }
};

seeDB();
