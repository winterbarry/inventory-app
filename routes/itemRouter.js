const express = require("express");

const router = express.Router();

const itemController = require("../controllers/itemController");

module.exports = (categoryManager) => {
  const controller = itemController(categoryManager);

  // Display add item form
  router.get("/new", controller.getNewItem);

  // Submit new item
  router.post("/new", controller.createItem);

  // Display edit item form
  router.get("/:id/edit", controller.getEditItem);

  // Submit edited item
  router.post("/:id/edit", controller.updateItem);

  // delete item
  router.post("/:id/delete", controller.deleteItem);

  return router;
};
