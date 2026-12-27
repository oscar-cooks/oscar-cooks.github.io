const indexView = document.getElementById("index-view");
const fullPageView = document.getElementById("full-page-view");
const container = document.getElementById("recipes-container");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("recipe-modal");
const modalClose = document.getElementById("modal-close");
const modalFullBtn = document.getElementById("modal-full-btn");
const backToIndexBtn = document.getElementById("back-to-index");
const logoHome = document.getElementById("logo-home");

let activeFilter = "all";
let currentRecipe = null;

function renderRecipes() {
  const query = searchInput.value.trim().toLowerCase();
  container.innerHTML = "";
  let totalShown = 0;

  categories.forEach((cat) => {
    if (activeFilter !== "all" && activeFilter !== cat.id) return;

    const matching = recipes.filter((r) => {
      if (r.category !== cat.id) return false;
      if (!query) return true;
      return (
        r.title.toLowerCase().includes(query) ||
        r.description.toLowerCase().includes(query) ||
        r.ingredients.some((i) => i.toLowerCase().includes(query))
      );
    });

    if (matching.length === 0) return;
    totalShown += matching.length;

    const section = document.createElement("section");
    section.className = "category-section";
    section.id = cat.id;

    const heading = document.createElement("h2");
    heading.className = "section-heading";
    heading.textContent = cat.label;
    section.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "recipe-grid";

    matching.forEach((recipe) => {
      const card = document.createElement("article");
      card.className = "recipe-card";
      card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.title}" onerror="this.style.display='none'">
        <div class="card-content">
          <p class="kicker">${recipe.categoryLabel}</p>
          <h3>${recipe.title}</h3>
          <p>${recipe.description}</p>
          <span class="card-meta">View Recipe &rarr;</span>
        </div>
      `;
      card.addEventListener("click", () => openModal(recipe));
      grid.appendChild(card);
    });

    section.appendChild(grid);
    container.appendChild(section);
  });

  if (totalShown === 0) {
    container.innerHTML = `<p>No recipes matched "${query}".</p>`;
  }
}

function openModal(recipe) {
  currentRecipe = recipe;
  const img = document.getElementById("modal-img");
  img.src = recipe.image;
  img.alt = recipe.title;
  img.style.display = "block";
  img.onerror = () => (img.style.display = "none");

  document.getElementById("modal-category").textContent = recipe.categoryLabel;
  document.getElementById("modal-title").textContent = recipe.title;
  document.getElementById("modal-desc").textContent = recipe.description;
  document.getElementById("modal-servings").textContent = `Makes: ${recipe.servings}`;

  document.getElementById("modal-ingredients").innerHTML = recipe.ingredients
    .map((i) => `<li>${i}</li>`)
    .join("");
  document.getElementById("modal-instructions").innerHTML = recipe.instructions
    .map((step) => `<li>${step}</li>`)
    .join("");

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function openFullPage(recipe) {
  closeModal();
  currentRecipe = recipe;

  document.getElementById("fp-category").textContent = recipe.categoryLabel;
  document.getElementById("fp-title").textContent = recipe.title;
  document.getElementById("fp-desc").textContent = recipe.description;
  document.getElementById("fp-servings").textContent = recipe.servings;
  document.getElementById("fp-time").textContent = recipe.time;
  document.getElementById("fp-sheet-servings").textContent = `Makes: ${recipe.servings}`;

  const fpImg = document.getElementById("fp-img");
  fpImg.src = recipe.image;
  fpImg.alt = recipe.title;
  fpImg.style.display = "block";
  fpImg.onerror = () => (fpImg.style.display = "none");

  document.getElementById("fp-story").innerHTML = (recipe.story || [])
    .map((p) => `<p>${p}</p>`)
    .join("");
  document.getElementById("fp-ingredients").innerHTML = recipe.ingredients
    .map((i) => `<li>${i}</li>`)
    .join("");
  document.getElementById("fp-instructions").innerHTML = recipe.instructions
    .map((step) => `<li>${step}</li>`)
    .join("");

  const notesWrap = document.getElementById("fp-notes-wrap");
  if (recipe.notes) {
    notesWrap.style.display = "block";
    document.getElementById("fp-notes").textContent = recipe.notes;
  } else {
    notesWrap.style.display = "none";
  }

  indexView.style.display = "none";
  fullPageView.style.display = "block";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showIndex() {
  fullPageView.style.display = "none";
  indexView.style.display = "block";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

modalFullBtn.addEventListener("click", () => {
  if (currentRecipe) openFullPage(currentRecipe);
});

backToIndexBtn.addEventListener("click", showIndex);
logoHome.addEventListener("click", (e) => {
  e.preventDefault();
  showIndex();
});

document.querySelectorAll("[data-nav]").forEach((link) => {
  link.addEventListener("click", () => {
    showIndex();
  });
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderRecipes();
  });
});

searchInput.addEventListener("input", renderRecipes);
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

renderRecipes();
