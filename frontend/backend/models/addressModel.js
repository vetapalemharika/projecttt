import { getDb } from "../config/db.js";

export const create = async (customerId, data) => {
  const db = getDb();
  const { address_line, city, state, pincode, is_primary } = data;
  const result = await db.run(
    "INSERT INTO addresses (customer_id, address_line, city, state, pincode, is_primary) VALUES (?, ?, ?, ?, ?, ?)",
    [customerId, address_line, city, state, pincode, is_primary || 0]
  );
  return { id: result.lastID, customer_id: customerId, ...data };
};

export const findByCustomerId = async (customerId) => {
  const db = getDb();
  return await db.all("SELECT * FROM addresses WHERE customer_id = ?", [
    customerId,
  ]);
};

export const update = async (id, data) => {
  const db = getDb();
  const { address_line, city, state, pincode, is_primary } = data;
  await db.run(
    "UPDATE addresses SET address_line=?, city=?, state=?, pincode=?, is_primary=? WHERE id=?",
    [address_line, city, state, pincode, is_primary, id]
  );
  return await db.get("SELECT * FROM addresses WHERE id = ?", [id]);
};

export const remove = async (id) => {
  const db = getDb();
  return await db.run("DELETE FROM addresses WHERE id = ?", [id]);
};
