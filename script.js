const searchBox = document.querySelector(".welcome input");
const recipeCards = document.querySelectorAll(".recipe-card");

searchBox.addEventListener("input", function () {
  const searchText = searchBox.value.toLowerCase();

  recipeCards.forEach(function (card) {
    const recipeName = card.textContent.toLowerCase();

    if (recipeName.includes(searchText)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
