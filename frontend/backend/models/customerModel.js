import { getDb } from "../config/db.js";

export const create = async (data) => {
  const db = getDb();
  const { first_name, last_name, phone, email } = data;
  const result = await db.run(
    "INSERT INTO customers (first_name, last_name, phone, email) VALUES (?, ?, ?, ?)",
    [first_name, last_name, phone, email]
  );
  return { id: result.lastID, ...data };
};

export const findAll = async () => {
  const db = getDb();
  return await db.all("SELECT * FROM customers");
};

export const findById = async (id) => {
  const db = getDb();
  return await db.get("SELECT * FROM customers WHERE id = ?", [id]);
};

export const update = async (id, data) => {
  const db = getDb();
  const { first_name, last_name, phone, email } = data;
  await db.run(
    "UPDATE customers SET first_name=?, last_name=?, phone=?, email=? WHERE id=?",
    [first_name, last_name, phone, email, id]
  );
  return findById(id);
};

export const remove = async (id) => {
  const db = getDb();
  return await db.run("DELETE FROM customers WHERE id = ?", [id]);
};

export const search = async (city, state, pincode) => {
  const db = getDb();
  let query = `
    SELECT c.*, a.city, a.state, a.pincode 
    FROM customers c 
    JOIN addresses a ON c.id = a.customer_id 
    WHERE 1=1
  `;
  const params = [];
  if (city) {
    query += " AND a.city = ?";
    params.push(city);
  }
  if (state) {
    query += " AND a.state = ?";
    params.push(state);
  }
  if (pincode) {
    query += " AND a.pincode = ?";
    params.push(pincode);
  }
  return await db.all(query, params);
};
