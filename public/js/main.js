// =====================================
// EDIT CATEGORY MODAL
// =====================================

// Get modal elements
const editModal = document.getElementById("edit-category-modal");

const openEditModal = document.getElementById("open-edit-modal");

const closeEditModal = document.getElementById("close-edit-modal");

// Open modal
if (openEditModal && editModal) {
  openEditModal.addEventListener("click", () => {
    editModal.style.display = "flex";
  });
}

// Close modal
if (closeEditModal && editModal) {
  closeEditModal.addEventListener("click", () => {
    editModal.style.display = "none";
  });
}

// =====================================
// ADD ITEM MODAL
// =====================================

// Get modal elements
const addItemModal = document.getElementById("add-item-modal");

const openAddItemModal = document.getElementById("open-add-item-modal");

const closeAddItemModal = document.getElementById("close-add-item-modal");

// Open modal
if (openAddItemModal && addItemModal) {
  openAddItemModal.addEventListener("click", () => {
    addItemModal.style.display = "flex";
  });
}

// Close modal
if (closeAddItemModal && addItemModal) {
  closeAddItemModal.addEventListener("click", () => {
    addItemModal.style.display = "none";
  });
}

// =====================================
// EDIT ITEM MODAL
// =====================================

// Get modal elements
const editItemModal = document.getElementById("edit-item-modal");

const cancelEditItem = document.getElementById("cancelEditItem");

// Get all Edit Item buttons
const openEditItemButtons = document.querySelectorAll(".edit-item-button");

// Open Edit Item modal
openEditItemButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Get selected item's ID
    const itemId = button.dataset.itemId;

    console.log("Selected item ID:", itemId);

    // Display modal
    editItemModal.style.display = "flex";
  });
});

// Close Edit Item modal
if (cancelEditItem && editItemModal) {
  cancelEditItem.addEventListener("click", () => {
    editItemModal.style.display = "none";
  });
}
