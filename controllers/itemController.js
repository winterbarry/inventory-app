const itemManager = require("../storages/itemManager");

module.exports = (categoryManager) => {
  // Display the new item form
  const getNewItem = async (req, res) => {
    try {
      // Get category ID from URL
      const category_id = req.query.category_id;

      // Retrieve category information
      const category = await categoryManager.getCategoryById(category_id);

      // Check if category exists
      if (!category) {
        return res.status(404).send("Category not found");
      }

      // Render the form, initially hidden
      res.render("items/new", {
        category,
      });
    } catch (error) {
      console.error("Error displaying new item form:", error);
      res.status(500).send("Unable to display new item form");
    }
  };

  // Create a new item
  const createItem = async (req, res) => {
    try {
      // Get form data
      const { name, quantity, price, category_id } = req.body;

      // Basic validation
      if (
        !name ||
        quantity === undefined ||
        quantity === "" ||
        price === undefined ||
        price === "" ||
        !category_id
      ) {
        return res.status(400).send("Please complete all required fields");
      }

      // Validate quantity
      if (!Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
        return res.status(400).send("Quantity must be a non-negative integer");
      }

      // Validate price
      if (!Number.isFinite(Number(price)) || Number(price) < 0) {
        return res.status(400).send("Price must be a non-negative number");
      }

      // Check that the category exists
      const category = await categoryManager.getCategoryById(category_id);

      if (!category) {
        return res.status(404).send("Category not found");
      }

      // Create item data object
      const itemData = {
        name,
        quantity: Number(quantity),
        price: Number(price),
        category_id: Number(category_id),
      };

      // Call itemManager to add the item
      await itemManager.addItem(itemData);

      // Return to the category edit page
      res.redirect(`/categories/${category_id}/edit`);
    } catch (error) {
      console.error("Error creating item:", error);
      res.status(500).send("Unable to create item");
    }
  };

  // Display the edit item form
  const getEditItem = async (req, res) => {
    try {
      // Get item ID from URL parameters
      const item_id = req.params.id;

      // Retrieve item information
      const item = await itemManager.getItemById(item_id);

      // Check if item exists
      if (!item) {
        return res.status(404).send("Item not found");
      }

      // Retrieve the item's category
      const category = await categoryManager.getCategoryById(item.category_id);

      // Check if category exists
      if (!category) {
        return res.status(404).send("Category not found");
      }

      // Render edit item form
      res.render("items/edit", {
        item,
        category,
      });
    } catch (error) {
      console.error("Error displaying edit item form:", error);
      res.status(500).send("Unable to display edit item form");
    }
  };

  // Update an existing item
  const updateItem = async (req, res) => {
    try {
      // Get item ID from URL parameters
      const item_id = req.params.id;

      // Get updated form data
      const { name, quantity, price } = req.body;

      // Basic validation
      if (
        !name ||
        quantity === undefined ||
        quantity === "" ||
        price === undefined ||
        price === ""
      ) {
        return res.status(400).send("Please complete all required fields");
      }

      // Validate quantity
      if (!Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
        return res.status(400).send("Quantity must be a non-negative integer");
      }

      // Validate price
      if (!Number.isFinite(Number(price)) || Number(price) < 0) {
        return res.status(400).send("Price must be a non-negative number");
      }

      // Check that item exists
      const existingItem = await itemManager.getItemById(item_id);

      if (!existingItem) {
        return res.status(404).send("Item not found");
      }

      // Create updated item data object
      const itemData = {
        name,
        quantity: Number(quantity),
        price: Number(price),
      };

      // Update item
      await itemManager.updateItem(item_id, itemData);

      // Return to the item's category edit page
      res.redirect(`/categories/${existingItem.category_id}/edit`);
    } catch (error) {
      console.error("Error updating item:", error);
      res.status(500).send("Unable to update item");
    }
  };

  // Delete existing item
  const deleteItem = async (req, res) => {
    try {
      // get item id from URL parameters
      const item_id = req.params.id;

      // Retrieve the item
      const existingItem = await itemManager.getItemById(item_id);

      // Check whether the item exists
      if (!existingItem) {
        return res.status(404).send("Item not found");
      }

      // Store the item's category ID before deletion
      const category_id = existingItem.category_id;

      // Delete the item
      await itemManager.deleteItem(item_id);

      // use the category ID to return to category edit page
      res.redirect(`/categories/${category_id}/edit`);
    } catch (error) {
      console.error("Error deleting item:", error);
      res.status(500).send("Unable to delete item");
    }
  };

  return {
    getNewItem,
    createItem,
    getEditItem,
    updateItem,
    deleteItem,
  };
};
