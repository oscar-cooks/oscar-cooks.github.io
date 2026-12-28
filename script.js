(function () {
  const byId = (id) => recipes.find((r) => r.id === id);

  const origOpenModal = openModal;
  openModal = function (recipe) {
    origOpenModal(recipe);
    history.pushState({ recipeId: recipe.id }, "", "/" + recipe.id);
  };

  const origOpenFullPage = openFullPage;
  openFullPage = function (recipe) {
    origOpenFullPage(recipe);
    history.pushState({ recipeId: recipe.id }, "", "/" + recipe.id);
  };

  const origCloseModal = closeModal;
  closeModal = function () {
    origCloseModal();
    if (location.pathname !== "/") history.pushState({}, "", "/");
  };

  const origShowIndex = showIndex;
  showIndex = function () {
    origShowIndex();
    if (location.pathname !== "/") history.pushState({}, "", "/");
  };

  window.addEventListener("popstate", () => {
    const slug = location.pathname.replace(/^\/+|\/+$/g, "");
    const recipe = slug ? byId(slug) : null;
    if (recipe) {
      origOpenFullPage(recipe);
    } else {
      origCloseModal();
      origShowIndex();
    }
  });

  const initialSlug = location.pathname.replace(/^\/+|\/+$/g, "");
  const initialRecipe = initialSlug ? byId(initialSlug) : null;
  if (initialRecipe) {
    origOpenFullPage(initialRecipe);
  }
})();
