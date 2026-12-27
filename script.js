const categories = [
  { id: "savory", label: "Savory & Mains" },
  { id: "sauces", label: "Sauces" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks & Treats" }
];

const recipes = [
  {
    id: "fettuccine",
    title: "How to Make Fresh Fettuccine from Scratch",
    category: "savory",
    categoryLabel: "Savory & Mains",
    image: "images/fettuccine.jpg",
    servings: "2 servings",
    time: "30 mins",
    description: "This surprisingly simple yet delicious recipe is a great way to level up an easy meal.",
    story: [
      "Fresh pasta sounds intimidating until you realize it is literally two ingredients: flour and eggs. You do not need a pasta machine or fancy equipment—just a counter, a fork, a rolling pin, and a sharp knife.",
      "The key is patience during the rest step. Letting the dough sit for 15 minutes relaxes the gluten so it actually rolls out thin instead of snapping back at you."
    ],
    notes: "Use plenty of bench flour when folding and slicing so the ribbons don't stick together. Fresh pasta cooks way faster than boxed—taste it around the 2-minute mark.",
    ingredients: [
      "2 large eggs",
      "1 cup all-purpose or 00 flour"
    ],
    instructions: [
      "Create a volcano shape with the flour and crack the eggs into the crater.",
      "Whisk the eggs with a fork while slowly mixing in the flour.",
      "When all eggs and flour are combined, knead into a ball, using ample flour to stop it from sticking.",
      "Let the dough rest for 15 minutes.",
      "Roll out as flat as possible with a rolling pin into a long strip. Use flour to stop it from sticking.",
      "Flour the strip of dough, and fold it along the long edge at regular intervals (around 3 inches) to create a layered roll.",
      "Using a sharp knife, cut through the folded pasta at your desired width.",
      "Gently unfold the cut pasta to reveal the individual noodles.",
      "Boil for 2–3 minutes."
    ]
  },
  {
    id: "ratatouille",
    title: "Confit Byaldi (Ratatouille)",
    category: "savory",
    categoryLabel: "Savory & Mains",
    image: "images/ratatouille.jpg",
    servings: "4–6 servings",
    time: "1 hr 25 mins",
    description: "A colorful, oven-baked twist on classic ratatouille with thinly sliced vegetables layered over a rich roasted pepper and tomato sauce.",
    story: [
      "Confit byaldi is the sleek, layered version of ratatouille that takes a little extra slicing up front but pays off massively when it comes out of the oven looking like art.",
      "Roasting slowly at 325°F keeps the vegetables tender and sweet without turning them mushy, while the blended pepper-and-onion base gives every bite real depth."
    ],
    notes: "Try to keep your slices consistent in thickness so everything cooks evenly. It tastes even better the next day after sitting in the fridge overnight.",
    ingredients: [
      "1 red bell pepper, diced",
      "1 zucchini",
      "1 yellow squash",
      "1 eggplant",
      "1/2 yellow onion, diced",
      "3 tomatoes",
      "170g tomato paste"
    ],
    instructions: [
      "Sauté the diced onion and red bell pepper for 10–15 minutes until softened.",
      "Once cooked, blend in a food processor with the tomato paste to create a smooth sauce.",
      "Preheat the oven to 325°F.",
      "Spread a 1/2-inch layer of sauce on the bottom of a casserole pan.",
      "Cut the zucchini, yellow squash, eggplant, and tomatoes into circular slices between 1/8-inch and 1/4-inch thick.",
      "Layer the slices nearly vertically in a spiral shape around the pan, alternating colors for a neat pattern.",
      "Bake for 45–65 minutes until tender.",
      "Serve warm. Leaving leftovers in a sealed container in the fridge overnight enhances the flavor."
    ]
  },
  {
    id: "pizza",
    title: "Plain / Pepperoni Pizza",
    category: "savory",
    categoryLabel: "Savory & Mains",
    image: "images/pizza.jpg",
    servings: "1 pizza (10–12 inches)",
    time: "55 mins",
    description: "Ever just crave pizza but don't want to buy it? This homemade version tastes even better!",
    story: [
      "When you want pizza right now and don't want to wait overnight for a cold-ferment dough, this quick 30-minute rise gets you a crisp bottom and chewy edge from scratch.",
      "Cranking the oven up to 475°F is what gives the crust that golden color before the cheese burns."
    ],
    notes: "If the dough fights back while stretching, let it rest on the counter for 5 minutes and try again.",
    ingredients: [
      "1/2 cup warm water",
      "1 1/2 tsp instant yeast",
      "1 1/3 cups all-purpose flour",
      "3/4 tsp salt",
      "1 tbsp olive oil",
      "Favorite pizza sauce, mozzarella, and pepperoni (for topping)"
    ],
    instructions: [
      "Combine the warm water and yeast in a mixing bowl. Stir until well mixed.",
      "Add the flour, salt, and olive oil.",
      "Stir to combine.",
      "Transfer the dough to a floured surface. Add flour 1 tablespoon at a time if the dough is too sticky.",
      "Knead the dough for 5 minutes until smooth.",
      "Place the dough ball in a lightly oiled mixing bowl and cover with a clean, damp kitchen towel or plastic wrap.",
      "Let the dough rise for 30 minutes, then remove from the bowl.",
      "Gently stretch the dough into a 10–12 inch crust, leaving the edge slightly thicker. Transfer to a lightly floured baking sheet.",
      "Preheat the oven to 475°F, then add your sauce, cheese, and pepperoni.",
      "Bake at 475°F for 15 minutes until the crust is golden brown and the cheese is melted. Cut into quarters and enjoy!"
    ]
  },
  {
    id: "miso-sauce",
    title: "Creamy Miso Sauce",
    category: "sauces",
    categoryLabel: "Sauces",
    image: "images/miso-sauce.jpg",
    servings: "2 servings",
    time: "10 mins",
    description: "This deliciously creamy sauce is my go-to when I make fresh fettuccine.",
    story: [
      "Miso paste is an underrated weeknight shortcut for pasta. It brings instant savory depth without needing to simmer a sauce for hours.",
      "Whisking it into warm milk with a bit of chili flake and butter turns it velvety in under ten minutes—and it clings ridiculously well to fresh fettuccine."
    ],
    notes: "Keep the heat low once the miso goes in so the sauce stays glossy and doesn't split. A splash of starchy pasta water helps tie everything together.",
    ingredients: [
      "1 tablespoon unsalted butter (optional)",
      "Olive oil",
      "Chili flakes",
      "2 tablespoons miso paste",
      "Milk (to desired creaminess)",
      "Parmesan (garnish)",
      "Fresh basil (garnish)"
    ],
    instructions: [
      "Warm a drizzle of olive oil (and the butter, if using) in a pan over medium-low heat.",
      "Add a pinch of chili flakes and stir briefly until fragrant.",
      "Lower the heat and stir in the miso paste until softened and glossy.",
      "Slowly pour in milk while whisking until a smooth, creamy sauce forms.",
      "Toss your cooked pasta directly in the sauce (add a splash of pasta water if it gets too thick).",
      "Top with grated Parmesan and fresh basil, then serve right away."
    ]
  },
  {
    id: "creme-brulee",
    title: "How to Make Crème Brûlée",
    category: "desserts",
    categoryLabel: "Desserts",
    image: "images/creme-brulee.jpg",
    servings: "1–2 servings",
    time: "1 hr + chill",
    description: "This French creation is perfect when you're craving something sweet and creamy. Despite how complicated it seems, it's rather simple to make—especially with a blowtorch.",
    story: [
      "Crème brûlée feels fancy, mostly because of the shatter-crisp caramelized sugar on top. Underneath, it's just four pantry staples baked gently in a water bath.",
      "To me, the hardest part is merely melting the sugar on top—if you have a blowtorch, it's genuinely effortless."
    ],
    notes: "Keep your whisk submerged when mixing the cream so you don't whip air bubbles into the custard. Pull them from the oven while the centers still jiggle slightly.",
    ingredients: [
      "3 egg yolks",
      "1/2 cup heavy whipping cream",
      "1/4 cup sugar (plus 1 tsp per custard for topping)",
      "1 teaspoon vanilla extract"
    ],
    instructions: [
      "Gather ingredients and preheat the oven to 300°F.",
      "In a glass bowl, add the egg yolks, sugar, and vanilla.",
      "Whisk until well-blended.",
      "Add the heavy whipping cream. Whisk well while keeping the whisk submerged—do not whisk in air or use an electric mixer.",
      "Pour into ramekins.",
      "Place the ramekins in an 8\" or 9\" square glass baking dish and pour in 2 cups of very hot water (about 1/2\" up the sides of the ramekins).",
      "Bake at 300°F for 50–60 minutes until the centers are slightly jiggly. Cool in a water bath, cover with plastic wrap, and chill in the fridge for 6–12 hours.",
      "After cooling, sprinkle 1 teaspoon of sugar over each custard. Melt with a torch until browned and hard, then serve immediately.",
      "Alternative: melt sugar carefully on the stove and pour over the chilled custard."
    ]
  },
  {
    id: "healthy-tiramisu",
    title: "Healthy Tiramisu (With Yogurt)",
    category: "desserts",
    categoryLabel: "Desserts",
    image: "images/tiramisu.jpg",
    servings: "2–4 servings",
    time: "15 mins + chill",
    description: "A lighter take on classic tiramisu that delivers that sweet, creamy, chocolaty craving while keeping it heart-healthy.",
    story: [
      "Have you ever craved something sweet, creamy, a bit chocolaty, and with a nice texture? That's me 24/7.",
      "Swapping mascarpone for 2% plain Greek yogurt sweetened with maple syrup mimics the classic dessert surprisingly well—and if you freeze it, it turns into an ice-cream-like treat."
    ],
    notes: "Dip the ladyfingers quickly (1–2 seconds per side) so they don't get soggy. If you're using granola instead, just spoon the coffee over it.",
    ingredients: [
      "1 3/4 cups plain Greek yogurt (I use 2%)",
      "2–3 tablespoons maple syrup, to taste",
      "1 teaspoon vanilla extract",
      "1/2 cup strongly brewed coffee or espresso, cooled",
      "5 to 6 ladyfingers (or 3/4–1 inch of granola covering the bottom)",
      "1 tablespoon cocoa powder, for dusting"
    ],
    instructions: [
      "Add the Greek yogurt, maple syrup, and vanilla extract to a bowl and stir until smooth and well combined.",
      "Spread the yogurt mixture into a 9×6 baking dish (or directly in a storage container).",
      "Quickly dip each ladyfinger into the cooled coffee for 1–2 seconds per side and arrange slightly apart. If using granola, pour 6–8 teaspoons of coffee over it.",
      "Dust the top with cocoa powder.",
      "Refrigerate (or freeze for an ice-cream consistency) for at least 1–2 hours before serving."
    ]
  },
  {
    id: "lava-cake",
    title: "Chocolate Lava Cake",
    category: "desserts",
    categoryLabel: "Desserts",
    image: "images/lava-cake.jpg",
    servings: "1 cake",
    time: "20 mins",
    description: "All about that gooey, molten center. Timing is everything here—pull it out right on time so it doesn't turn into a regular cake!",
    story: [
      "I'm not a fan of crunchy cookies—I like a soft, gooey core, and chocolate lava cake takes that to the next level.",
      "I've embarrassingly overcooked mine for my family before (yes, it became a normal chocolate cake), which is why I stress the timing here. I'm usually pretty relaxed on exact measurements, but keep an eye on the oven for this one."
    ],
    notes: "Dusting the buttered ramekin with cocoa powder instead of flour keeps the outside deep dark brown with no white patches.",
    ingredients: [
      "30g butter or oil",
      "20g cocoa powder",
      "1/8 cup milk",
      "30g all-purpose flour",
      "1 egg",
      "20–25g sugar (depending on how sweet you want it)"
    ],
    instructions: [
      "Preheat the oven to 425°F.",
      "Crack the egg into a large bowl and whisk the egg and milk together.",
      "Add the sugar and mix.",
      "Add the flour and mix.",
      "Add the cocoa powder and mix.",
      "Add the melted butter or oil and mix until smooth.",
      "Smear the inside of your ramekin with butter and dust it with cocoa powder.",
      "Pour the batter in.",
      "Bake for 10–13 minutes.",
      "Use a knife to separate the edges of the cake from the ramekin.",
      "Turn upside down and pat until the cake falls out.",
      "Flip back over, sprinkle with powdered sugar, and serve warm."
    ]
  },
  {
    id: "cookies",
    title: "Chocolate Chip Cookies",
    category: "desserts",
    categoryLabel: "Desserts",
    image: "images/cookies.jpg",
    servings: "9 large cookies",
    time: "25 mins",
    description: "Soft on the inside, crunchy on the outside—especially good on a cold day. Bake a little longer if you prefer them crispier.",
    story: [
      "Chocolate chip cookies that are soft on the inside and crisp around the edges just hit the right spot—especially on a cold day after being outside.",
      "You can adjust the softness by tweaking the bake time, though I don't recommend leaving them in too long or they dry out."
    ],
    notes: "Letting them sit on the hot baking sheet for 10 minutes after coming out of the oven finishes cooking the centers without making them tough.",
    ingredients: [
      "1/2 cup (1 stick) unsalted butter, softened",
      "1/2 cup light brown sugar, packed",
      "1/4 cup granulated white sugar",
      "1 large egg (room temperature)",
      "1 teaspoon pure vanilla extract",
      "1 3/4 cups all-purpose flour",
      "3/4 teaspoon baking soda",
      "1/2 teaspoon salt",
      "3/4 cup semi-sweet chocolate chips"
    ],
    instructions: [
      "Preheat the oven to 350°F.",
      "Whisk the flour, baking soda, and salt together in a medium bowl.",
      "Beat the softened butter, brown sugar, and white sugar in a large bowl for 2 minutes until smooth. Add the egg and vanilla extract and beat until fully mixed.",
      "Add the dry flour mix into the wet butter mix. Stir gently until a thick dough forms, then fold in the chocolate chips.",
      "Divide the dough into 9 equal large balls (about 3 tablespoons or 2 ounces each).",
      "Place a few inches apart on a lined baking sheet. Bake at 350°F (175°C) for 10–12 minutes until edges are golden but centers are still soft.",
      "Let them rest on the hot pan for 10 minutes to set, then move to a wire rack."
    ]
  },
  {
    id: "milk-boba",
    title: "Milk Boba",
    category: "drinks",
    categoryLabel: "Drinks & Treats",
    image: "images/milk-boba.jpg",
    servings: "1 serving",
    time: "25 mins",
    description: "Sweet, chewy, homemade boba pearls! Store-bought pearls are soaked in brown sugar syrup for that dark look—here's an easy DIY version to start with.",
    story: [
      "You might wonder why homemade boba pearls look lighter than the ones at a shop. Store-bought pearls are soaked in dark brown sugar or caramel syrup for extra color and sweetness.",
      "I personally don't find it necessary—this simpler version still hits that sweet, chewy craving, and it's a great base to try before leveling up."
    ],
    notes: "Rinsing the pearls in cold water right after boiling stops them from sticking together and firms up that chewy texture.",
    ingredients: [
      "1/4 cup brown sugar",
      "1/4 cup hot water",
      "1/3 cup glutinous rice flour",
      "Cold milk (for serving)"
    ],
    instructions: [
      "Add the brown sugar and hot water to a bowl and mix until dissolved.",
      "Add the glutinous rice flour and mix well.",
      "If the mixture is too liquidy, add more glutinous rice flour in small batches until a dough forms.",
      "Knead the dough, adding a little extra flour if needed.",
      "Roll into logs and cut into small boba pieces.",
      "Roll each piece into a ball.",
      "Boil for 2–3 minutes until the pearls float to the top.",
      "Drain and rinse in cold water.",
      "Add to cold milk (or your favorite milk tea) and enjoy!"
    ]
  },
  {
    id: "red-bean-mochi",
    title: "Red Bean Mochi (Rice Paper)",
    category: "drinks",
    categoryLabel: "Drinks & Treats",
    image: "images/red-bean-mochi.jpg",
    servings: "4–5 pieces",
    time: "1 hr 15 mins (mostly simmering)",
    description: "An easier, healthier shortcut to traditional red bean mochi—with homemade sweet red bean filling made from dried red beans wrapped in soft rice paper.",
    story: [
      "Mochi is one of my favorite sweets, but it's often expensive to buy. Even after conquering a few difficult dishes, I've never really been able to get traditional mochi dough quite right.",
      "That led me to this alternative: simmering dried red beans into a sweet, thick filling and wrapping it in softened rice paper. It isn't identical to traditional red bean mochi, but it's easier, healthier, and genuinely delicious."
    ],
    notes: "If you soak the dried red beans overnight, they cook much faster. Drain the water well before mashing so the filling holds its shape inside the rice paper.",
    ingredients: [
      "1/2 cup dried red beans (adzuki beans)",
      "Water (for soaking and simmering)",
      "2–3 tablespoons sugar (to taste)",
      "Pinch of salt",
      "4–5 rice paper sheets",
      "Warm water (for dipping rice paper)"
    ],
    instructions: [
      "Rinse the dried red beans and soak them in water for at least 4 hours (or overnight).",
      "Drain the soaked beans, place them in a small pot, and cover with fresh water by about 2 inches.",
      "Bring to a boil, then lower the heat and simmer for 45–60 minutes (adding water if needed) until the beans are very soft and crush easily between your fingers.",
      "Drain off any excess water, stir in the sugar and a pinch of salt, and mash the beans with a fork until a thick, smooth paste forms. Let cool completely.",
      "Scoop 1–2 tablespoons of the cooled red bean filling and shape into small flat squares or rounds.",
      "Quickly dip a sheet of rice paper in warm water for a few seconds until pliable, then lay it flat on a plate.",
      "Place the red bean filling in the center and fold the edges of the rice paper tightly over the filling to form a neat parcel.",
      "Repeat with the remaining sheets and filling. Serve immediately while soft and chewy."
    ]
  }
];

const indexView = document.getElementById("index-view");
const fullPageView = document.getElementById("full-page-view");
const container = document.getElementById("recipes-container");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("recipe-modal");
const modalClose = document.getElementById("modal-close");
const modalFullPageBtn = document.getElementById("modal-full-page-btn");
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
        <div class="img-frame">
          <img src="${recipe.image}" alt="${recipe.title}" onerror="this.style.display='none'">
        </div>
        <span class="eyebrow">${recipe.categoryLabel}</span>
        <h3>${recipe.title}</h3>
        <p class="card-desc">${recipe.description}</p>
        <div class="card-actions">
          <span class="card-link quick-trigger">Quick View</span>
          <span class="card-link full-trigger">Full Story &rarr;</span>
        </div>
      `;

      card.querySelector(".full-trigger").addEventListener("click", (e) => {
        e.stopPropagation();
        openFullPage(recipe);
      });

      card.addEventListener("click", () => openModal(recipe));
      grid.appendChild(card);
    });

    section.appendChild(grid);
    container.appendChild(section);
  });

  if (totalShown === 0) {
    container.innerHTML = `<p class="empty-state">No recipes matched "${query}".</p>`;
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

  document.getElementById("fp-story").innerHTML = recipe.story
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
    notesWrap.classList.remove("hidden");
    document.getElementById("fp-notes").textContent = recipe.notes;
  } else {
    notesWrap.classList.add("hidden");
  }

  indexView.classList.add("hidden");
  fullPageView.classList.remove("hidden");
  fullPageView.setAttribute("aria-hidden", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showIndex() {
  fullPageView.classList.add("hidden");
  fullPageView.setAttribute("aria-hidden", "true");
  indexView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

modalFullPageBtn.addEventListener("click", () => {
  if (currentRecipe) openFullPage(currentRecipe);
});

backToIndexBtn.addEventListener("click", showIndex);
logoHome.addEventListener("click", (e) => {
  e.preventDefault();
  showIndex();
});

document.querySelectorAll("[data-nav]").forEach((link) => {
  link.addEventListener("click", () => {
    if (!indexView.classList.contains("hidden")) return;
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
