const itemManager = require("../storages/itemManager");

module.exports = (categoryManager) => {
  // Display the new category form
  const showNewCategoryForm = (req, res) => {
    res.render("categories/new");
  };

  // Handle new category submission
  const addCategory = async (req, res) => {
    try {
      const { name, description } = req.body;

      // Validate category name
      if (!name || !name.trim()) {
        return res.status(400).send("Category name is required.");
      }

      // Save category in PostgreSQL
      const category = await categoryManager.addCategory(
        name.trim(),
        description ? description.trim() : "",
      );

      console.log("New category added:", category);

      // Redirect to homepage
      res.redirect("/");
    } catch (error) {
      console.error("Error adding category:", error);

      res.status(500).send("Unable to add category.");
    }
  };

  // Display individual categories
  const showCategory = async (req, res) => {
    try {
      const id = req.params.id;

      // Retrieve category information
      const category = await categoryManager.getCategoryById(id);

      if (!category) {
        return res.status(404).send("Category not found");
      }

      // Retrieve items belonging to this category
      const items = await itemManager.getItemsByCategory(id);

      // Render category details page
      res.render("categories/view", {
        category,
        items,
      });
    } catch (error) {
      console.error(error);
      res.status(500).send("Error retrieving category");
    }
  };

  const showEditCategoryForm = async (req, res) => {
    try {
      const id = req.params.id;

      // retrieve category
      const category = await categoryManager.getCategoryById(id);

      if (!category) {
        return res.status(404).send("Category not found");
      }

      // retrieve items belonging to this category
      const items = await itemManager.getItemsByCategory(id);

      res.render("categories/edit", {
        category,
        items,
      });
    } catch (error) {
      console.error("Error displaying edit category:", error);

      res.status(500).send("Unable to display edit category");
    }
  };

  const updateCategory = async (req, res) => {
    try {
      const id = req.params.id;

      const updatedCategory = await categoryManager.updateCategory(
        id,
        req.body,
      );

      res.render("categories/edit", {
        category: updatedCategory,
      });
    } catch (error) {
      console.error(error);
      res.status(500).send("Error updating category");
    }
  };

  const deleteCategory = async (req, res) => {
    try {
      // Get category ID from URL parameters
      const category_id = req.params.id;

      // Check whether the category exists
      const existingCategory =
        await categoryManager.getCategoryById(category_id);

      if (!existingCategory) {
        return res.status(404).send("Category not found");
      }

      // Delete the category
      await categoryManager.deleteCategory(category_id);

      // Return to homepage
      res.redirect("/");
    } catch (error) {
      console.error("Error deleting category:", error);
      res.status(500).send("Unable to delete category");
    }
  };

  return {
    showNewCategoryForm,
    addCategory,
    showCategory,
    showEditCategoryForm,
    updateCategory,
    deleteCategory,
  };
};
