const express = require("express");

const router = express.Router();

const categoryController = require("../controllers/categoryController");

module.exports = (categoryManager) => {
  const controller = categoryController(categoryManager);

  // Display new category form
  router.get("/new", controller.showNewCategoryForm);

  // Handle category submission
  router.post("/", controller.addCategory);

  // Display individual category
  router.get("/:id", controller.showCategory);

  // Display edit category form
  router.get("/:id/edit", controller.showEditCategoryForm);

  // Handle category updates
  router.post("/:id/edit", controller.updateCategory);

  // Delete a category
  router.post("/:id/delete", controller.deleteCategory);

  return router;
};
