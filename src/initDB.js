const pool = require("./db/connection");
const fs = require("fs");
const path = require("path");

const InitDB = async () => {
  try {
    const sql = fs.readFileSync(
      path.join(__dirname, "db", "schema.sql"),
      "utf-8",
    );
    await pool.query(sql);
    console.log(
      "Database initialized and created supplier, inventory tables successfully",
    );
  } catch (error) {
    console.log("error message:", error);
  }finally{
    await pool.end();
  }
};

InitDB();