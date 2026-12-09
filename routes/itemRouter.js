const express = require("express");

const router = express.Router();

const itemController = require("../controllers/itemController");

module.exports = (categoryManager) => {
  const controller = itemController(categoryManager);

  // Display add item form
  router.get("/new", controller.getNewItem);

  // Submit new item
  router.post("/new", controller.createItem);

  return router;
};
