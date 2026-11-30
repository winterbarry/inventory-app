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
