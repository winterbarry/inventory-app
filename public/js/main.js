// Get modal elements
const editModal = document.getElementById("edit-category-modal");

const openEditModal = document.getElementById("open-edit-modal");

const closeEditModal = document.getElementById("close-edit-modal");

// Open modal
if (openEditModal) {
  openEditModal.addEventListener("click", () => {
    editModal.style.display = "flex";
  });
}

// Close modal
if (closeEditModal) {
  closeEditModal.addEventListener("click", () => {
    editModal.style.display = "none";
  });
}

// target add item popup in /categories/edit.ejs
const addItemModal = document.getElementById("add-item-modal");

// target add item button in /categories/edit.ejs
const openAddItemModal = document.getElementById("open-add-item-modal");

const closeAddItemModal = document.getElementById("close-add-item-modal");

// Open add item modal
if (openAddItemModal && addItemModal) {
  openAddItemModal.addEventListener("click", () => {
    addItemModal.style.display = "flex";
  });
}

// Close add item modal
if (closeAddItemModal && addItemModal) {
  closeAddItemModal.addEventListener("click", () => {
    addItemModal.style.display = "none";
  });
}
