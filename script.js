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
const origin = document.createElement("p");
  origin.textContent = "🌎 From: " + country;

  const ingredientText = document.createElement("p");
  ingredientText.textContent = "Ingredients: " + ingredients;

  const instructionText = document.createElement("p");
  instructionText.textContent = "Instructions: " + instructions;

  recipeCard.appendChild(title);
  recipeCard.appendChild(origin);
  recipeCard.appendChild(ingredientText);
  recipeCard.appendChild(instructionText);

  document.getElementById("recipeList").appendChild(recipeCard);

  recipeForm.reset();

  alert("Your recipe has been added! 🍓");
});
