const express = require("express");
const path = require("path");

const CategoryManager = require("./storages/categoryManager");

const categoryRouter = require("./routes/categoryRouter");
const itemRouter = require("./routes/itemRouter");

const app = express();

// Create a CategoryManager instance to manage category data
const categoryManager = new CategoryManager();

// Configure EJS as the template engine
app.set("view engine", "ejs");

// Set the directory containing EJS views
app.set("views", path.join(__dirname, "views"));

// Serve static files such as CSS and JavaScript
app.use(express.static(path.join(__dirname, "public")));

// Parse form data submitted through POST requests
app.use(express.urlencoded({ extended: true }));

// Display the dashboard with all categories
app.get("/", async (req, res) => {
  try {
    // Retrieve all categories from the database
    const categories = await categoryManager.getAllCategories();

    // Render the dashboard and pass the categories to EJS
    res.render("index", {
      categories: categories,
    });
  } catch (error) {
    // Handle database retrieval errors
    console.error("Error retrieving categories:", error);

    res.status(500).send("Unable to load dashboard.");
  }
});

// Register category routes and provide the CategoryManager instance
app.use("/categories", categoryRouter(categoryManager));

// Register item routes and provide the CategoryManager instance
app.use("/items", itemRouter(categoryManager));

// Start the server on port 3000
const PORT = 3000;

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }

  console.log(`Server running at http://localhost:${PORT}`);
});
