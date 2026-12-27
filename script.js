const categories = [
  { id: "savory", label: "Savory & Mains" },
  { id: "sauces", label: "Sauces" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks & Snacks" }
];

const recipes = [
  {
    id: "fettuccine",
    title: "How to Make Fresh Fettuccine from Scratch",
    category: "savory",
    categoryLabel: "Savory & Mains",
    image: "images/fettuccine.jpg",
    servings: "2 servings",
    description: "This surprisingly simple yet delicious recipe is a great way to level up an easy meal.",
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
    description: "A colorful, oven-baked twist on classic ratatouille with thinly sliced vegetables layered over a rich roasted pepper and tomato sauce.",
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
    description: "Ever just crave pizza but don't want to buy it? This homemade version tastes even better!",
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
    description: "This deliciously creamy sauce is my go-to when I make fresh fettuccine.",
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
    description: "This French creation is perfect when you're craving something sweet and creamy. Despite how complicated it seems, it's rather simple to make—especially with a blowtorch.",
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
    description: "A lighter take on classic tiramisu that delivers that sweet, creamy, chocolaty craving while keeping it heart-healthy.",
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
    description: "All about that gooey, molten center. Timing is everything here—pull it out right on time so it doesn't turn into a regular cake!",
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
    description: "Soft on the inside, crunchy on the outside—especially good on a cold day. Bake a little longer if you prefer them crispier.",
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
    categoryLabel: "Drinks & Snacks",
    image: "images/milk-boba.jpg",
    servings: "1 serving",
    description: "Sweet, chewy, homemade boba pearls! Store-bought pearls are soaked in brown sugar syrup for that dark look—here's an easy DIY version to start with.",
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
    categoryLabel: "Drinks & Snacks",
    image: "images/red-bean-mochi.jpg",
    servings: "4–5 pieces",
    description: "An easier, healthier shortcut to traditional red bean mochi made by wrapping sweet red bean paste inside soft rice paper.",
    ingredients: [
      "4–5 rice paper sheets",
      "1/2 cup sweetened red bean paste (anko)",
      "Warm water (for dipping)"
    ],
    instructions: [
      "Scoop about 1–2 tablespoons of sweet red bean paste and shape into small flat squares or rounds.",
      "Quickly dip a sheet of rice paper in warm water for a few seconds until pliable, then lay it flat on a plate.",
      "Place the red bean filling in the center and fold the edges of the rice paper tightly over the filling to form a neat parcel.",
      "Repeat with the remaining sheets and filling.",
      "Serve immediately while soft and chewy."
    ]
  }
];

const container = document.getElementById("recipes-container");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");

const modal = document.getElementById("recipe-modal");
const modalClose = document.getElementById("modal-close");

let activeFilter = "all";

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
          <span class="badge">${recipe.categoryLabel}</span>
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
    container.innerHTML = `<p class="empty-state">No recipes matched "${query}".</p>`;
  }
}

function openModal(recipe) {
  const img = document.getElementById("modal-img");
  img.src = recipe.image;
  img.alt = recipe.title;
  img.style.display = "block";
  img.onerror = () => (img.style.display = "none");

  document.getElementById("modal-category").textContent = recipe.categoryLabel;
  document.getElementById("modal-title").textContent = recipe.title;
  document.getElementById("modal-desc").textContent = recipe.description;
  document.getElementById("modal-servings").textContent = `Makes: ${recipe.servings}`;

  const ingList = document.getElementById("modal-ingredients");
  ingList.innerHTML = recipe.ingredients.map((i) => `<li>${i}</li>`).join("");

  const instList = document.getElementById("modal-instructions");
  instList.innerHTML = recipe.instructions.map((step) => `<li>${step}</li>`).join("");

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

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
