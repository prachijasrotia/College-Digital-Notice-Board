document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector("#searchInput");
  const notices = document.querySelectorAll(".notice-card");

  if (!searchInput) return;

  searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase();

    notices.forEach((notice) => {
      notice.style.display = notice.textContent
        .toLowerCase()
        .includes(searchText)
        ? ""
        : "none";
    });
  });
});