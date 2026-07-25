document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.querySelector(".close-btn");

  // --- 1. FILTERING FUNCTIONALITY ---
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons and add to the clicked one
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");

      // Show/Hide items based on selected category
      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute("data-category");

        if (filterValue === "all" || filterValue === itemCategory) {
          item.classList.remove("hide");
        } else {
          item.classList.add("hide");
        }
      });
    });
  });

  // --- 2. LIGHTBOX POPUP FUNCTIONALITY ---
  const images = document.querySelectorAll(".img-box img");

  images.forEach(img => {
    img.addEventListener("click", () => {
      lightbox.style.display = "flex";
      lightboxImg.src = img.src;
    });
  });

  // Close Lightbox on Close Button click
  closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  // Close Lightbox on Background click
  lightbox.addEventListener("click", (e) => {
    if (e.target !== lightboxImg) {
      lightbox.style.display = "none";
    }
  });
});