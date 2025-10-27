// Portfolio Specific JavaScript
document.addEventListener("DOMContentLoaded", function () {
  // Portfolio Filtering and Search
  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioCards = document.querySelectorAll(".portfolio-card");
  const searchInput = document.getElementById("portfolioSearch");
  const portfolioGrid = document.getElementById("portfolioGrid");
  const noResults = document.getElementById("noResults");
  const videoModal = document.getElementById("videoModal");
  const modalVideo = document.getElementById("modalVideo");
  const videoTitle = document.getElementById("videoTitle");
  const videoDescription = document.getElementById("videoDescription");

  let activeFilter = "all";
  let searchTerm = "";

  // Filter buttons functionality
  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Update active button
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      // Update active filter
      activeFilter = this.dataset.filter;
      filterPortfolio();
    });
  });

  // Search functionality
  searchInput.addEventListener("input", function () {
    searchTerm = this.value.toLowerCase().trim();
    filterPortfolio();
  });

  // Filter portfolio function
  function filterPortfolio() {
    let visibleCount = 0;

    portfolioCards.forEach((card) => {
      const category = card.dataset.category;
      const title = card.dataset.title.toLowerCase();
      const description = card
        .querySelector(".card-content p")
        .textContent.toLowerCase();

      const matchesFilter = activeFilter === "all" || category === activeFilter;
      const matchesSearch =
        !searchTerm ||
        title.includes(searchTerm) ||
        description.includes(searchTerm) ||
        category.includes(searchTerm);

      if (matchesFilter && matchesSearch) {
        card.style.display = "block";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    // Show/hide no results message
    if (visibleCount === 0) {
      noResults.style.display = "block";
      portfolioGrid.style.display = "none";
    } else {
      noResults.style.display = "none";
      portfolioGrid.style.display = "grid";
    }
  }

  // Video modal functionality
  const playButtons = document.querySelectorAll(".play-btn");

  playButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const card = this.closest(".portfolio-card");
      const videoSource = card.querySelector("source").src;
      const title = card.querySelector("h3").textContent;
      const description = card.querySelector(".card-content p").textContent;

      // Set modal content
      modalVideo.querySelector("source").src = videoSource;
      modalVideo.load();
      videoTitle.textContent = title;
      videoDescription.textContent = description;

      // Show modal
      videoModal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  // Close modal
  const modalClose = document.querySelector(".modal-close");
  modalClose.addEventListener("click", closeModal);

  videoModal.addEventListener("click", function (e) {
    if (e.target === videoModal) {
      closeModal();
    }
  });

  function closeModal() {
    videoModal.classList.remove("active");
    modalVideo.pause();
    document.body.style.overflow = "auto";
  }

  // Keyboard navigation for modal
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && videoModal.classList.contains("active")) {
      closeModal();
    }
  });

  // URL parameter handling for direct filtering
  const urlParams = new URLSearchParams(window.location.search);
  const filterParam = urlParams.get("filter");

  if (filterParam) {
    const targetButton = document.querySelector(
      `[data-filter="${filterParam}"]`
    );
    if (targetButton) {
      targetButton.click();
    }
  }

  // Hover effects for cards
  portfolioCards.forEach((card) => {
    const video = card.querySelector("video");

    card.addEventListener("mouseenter", function () {
      if (video) {
        video.play().catch((e) => console.log("Autoplay prevented:", e));
      }
    });

    card.addEventListener("mouseleave", function () {
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    });
  });

  // Download functionality
  document.querySelectorAll(".action-btn .fa-download").forEach((icon) => {
    icon.addEventListener("click", function (e) {
      e.stopPropagation();
      const card = this.closest(".portfolio-card");
      const videoSource = card.querySelector("source").src;
      const title = card.querySelector("h3").textContent;

      // Create temporary download link
      const link = document.createElement("a");
      link.href = videoSource;
      link.download = `${title}.mp4`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  });
});
