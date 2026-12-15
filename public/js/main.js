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

const editItemForm = document.getElementById("editItemForm");

const cancelEditItem = document.getElementById("cancelEditItem");

// Get form fields
const editName = document.getElementById("editName");
const editPrice = document.getElementById("editPrice");
const editQuantity = document.getElementById("editQuantity");

// Get edit buttons
const openEditItemButtons = document.querySelectorAll(".edit-item-button");

// Open and populate edit modal
if (editItemModal && editItemForm && editName && editPrice && editQuantity) {
  openEditItemButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Get item ID
      const itemId = button.dataset.itemId;

      // Populate form fields
      editName.value = button.dataset.itemName;
      editPrice.value = button.dataset.itemPrice;
      editQuantity.value = button.dataset.itemQuantity;

      // Set form action
      editItemForm.action = `/items/${itemId}/edit`;

      // Display modal
      editItemModal.style.display = "flex";
    });
  });
}

// Close edit modal
if (cancelEditItem && editItemModal) {
  cancelEditItem.addEventListener("click", () => {
    editItemModal.style.display = "none";
  });
}

// =====================================
// REMOVE ITEM MODAL
// =====================================

// Get modal elements
const removeItemModal = document.getElementById("delete-modal");
const cancelDelete = document.getElementById("cancel-delete");
const confirmDelete = document.getElementById("confirm-delete");

// Get remove buttons
const removeItemButtons = document.querySelectorAll(".remove-item-button");

// Store ID of item selected for removal
let selectedItemId = null;

// Open remove modal
if (removeItemModal) {
  removeItemButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Get selected item's ID
      selectedItemId = button.dataset.itemId;

      // Display modal
      removeItemModal.style.display = "flex";
    });
  });
}

// Close remove modal
if (cancelDelete && removeItemModal) {
  cancelDelete.addEventListener("click", () => {
    removeItemModal.style.display = "none";

    // Clear selected item ID
    selectedItemId = null;
  });
}

// Confirm item deletion
if (confirmDelete && removeItemModal) {
  confirmDelete.addEventListener("click", () => {
    // Ensure an item has been selected
    if (!selectedItemId) {
      return;
    }

    // Send POST request to itemRouter
    fetch(`/items/${selectedItemId}/delete`, {
      method: "POST",
    })
      .then((response) => {
        // Navigate to redirected category edit page
        if (response.redirected) {
          window.location.href = response.url;
          return;
        }

        // Handle unsuccessful response
        if (!response.ok) {
          throw new Error("Unable to remove item");
        }
      })
      .catch((error) => {
        console.error("Error removing item:", error);
      });
  });
}
