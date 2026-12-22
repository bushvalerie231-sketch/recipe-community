const searchBox = document.querySelector(".welcome input");

function updateRecipeSearch() {
  const searchText = searchBox.value.toLowerCase();
  const recipeCards = document.querySelectorAll(".recipe-card");

  recipeCards.forEach(function(card) {
    const recipeName = card.textContent.toLowerCase();

    card.style.display = recipeName.includes(searchText)
      ? "block"
      : "none";
  });
}

searchBox.addEventListener("input", updateRecipeSearch);


const recipeForm = document.getElementById("recipeForm");

recipeForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("recipeName").value.trim();
  const country = document.getElementById("recipeCountry").value.trim();
  const ingredients = document.getElementById("recipeIngredients").value.trim();
  const instructions = document.getElementById("recipeInstructions").value.trim();

  const recipeCard = document.createElement("article");
  recipeCard.className = "recipe-card";

  const title = document.createElement("h3");
  title.textContent = "🍽️ " + name;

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

  updateRecipeSearch();

  alert("Your recipe has been added! 🍓");
});
console.log("View Recipe code is running!");
const recipeList = document.getElementById("recipeList");

recipeList.addEventListener("click", function(event) {
  const button = event.target.closest("button");

  if (!button) return;

  const card = button.closest(".recipe-card");

  if (!card) return;

  const details = card.querySelectorAll("p");

  let message = card.querySelector("h3").textContent;

  details.forEach(function(detail) {
    message += "\n\n" + detail.textContent;
  });

  alert(message);
});
const recipeModal = document.getElementById("recipeModal");
const recipeDetails = document.getElementById("recipeDetails");
const closeRecipe = document.getElementById("closeRecipe");

recipeList.addEventListener("click", function(event) {
  const button = event.target.closest("button");

  if (!button) return;

  const card = button.closest(".recipe-card");

  if (!card) return;

  recipeDetails.innerHTML = "";

  const title = card.querySelector("h3").textContent;
  const paragraphs = card.querySelectorAll("p");

  const heading = document.createElement("h2");
  heading.textContent = title;
  recipeDetails.appendChild(heading);

  paragraphs.forEach(function(paragraph) {
    const text = document.createElement("p");
    text.textContent = paragraph.textContent;
    recipeDetails.appendChild(text);
  });

  recipeModal.style.display = "flex";
});

closeRecipe.addEventListener("click", function() {
  recipeModal.style.display = "none";
});
.recipe-modal {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
  padding: 20px;
  z-index: 1000;
}

.recipe-modal-content {
  background: #fffdf7;
  padding: 30px;
  border-radius: 18px;
  max-width: 550px;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
}

#closeRecipe {
  position: absolute;
  top: 12px;
  right: 12px;
  border: none;
  background: transparent;
  font-size: 20px;
  cursor: pointer;
}
