const pool = require("../db/pool");
const Item = require("./item");

// Get all items
const getAllItems = async () => {
  const query = `
    SELECT *
    FROM items
    ORDER BY id ASC;
  `;

  const result = await pool.query(query);

  return result.rows.map(
    (item) =>
      new Item(item.id, item.name, item.quantity, item.price, item.category_id),
  );
};

// Get a single item by ID
const getItemById = async (id) => {
  const query = `
    SELECT *
    FROM items
    WHERE id = $1;
  `;

  const result = await pool.query(query, [id]);

  if (result.rows.length === 0) {
    return null;
  }

  const item = result.rows[0];

  return new Item(
    item.id,
    item.name,
    item.quantity,
    item.price,
    item.category_id,
  );
};

// Get all items belonging to a category
const getItemsByCategory = async (category_id) => {
  const query = `
    SELECT *
    FROM items
    WHERE category_id = $1
    ORDER BY id ASC;
  `;

  const result = await pool.query(query, [category_id]);

  return result.rows.map(
    (item) =>
      new Item(item.id, item.name, item.quantity, item.price, item.category_id),
  );
};

// Add a new item
const addItem = async (itemData) => {
  const { name, quantity, price, category_id } = itemData;

  const query = `
    INSERT INTO items (name, quantity, price, category_id)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;

  const result = await pool.query(query, [name, quantity, price, category_id]);

  const item = result.rows[0];

  return new Item(
    item.id,
    item.name,
    item.quantity,
    item.price,
    item.category_id,
  );
};

// Update an existing item
const updateItem = async (id, itemData) => {
  const { name, quantity, price, category_id } = itemData;

  const query = `
    UPDATE items
    SET name = $1,
        quantity = $2,
        price = $3,
        category_id = $4
    WHERE id = $5
    RETURNING *;
  `;

  const result = await pool.query(query, [
    name,
    quantity,
    price,
    category_id,
    id,
  ]);

  if (result.rows.length === 0) {
    return null;
  }

  const item = result.rows[0];

  return new Item(
    item.id,
    item.name,
    item.quantity,
    item.price,
    item.category_id,
  );
};

// Delete an item
const deleteItem = async (id) => {
  const query = `
    DELETE FROM items
    WHERE id = $1
    RETURNING *;
  `;

  const result = await pool.query(query, [id]);

  return result.rows[0] || null;
};

module.exports = {
  getAllItems,
  getItemById,
  getItemsByCategory,
  addItem,
  updateItem,
  deleteItem,
};
