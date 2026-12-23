const searchBox = document.querySelector(".welcome input");

function updateRecipeSearch() {
  let favoriteRecipes = JSON.parse(localStorage.getItem("favoriteRecipes")) || [];
  function addFavoriteButtons() {
  const recipeCards = document.querySelectorAll(".recipe-card");

  recipeCards.forEach(function(card) {
    if (card.querySelector(".favorite-button")) return;

    const button = document.createElement("button");
    button.className = "favorite-button";

    const title = card.querySelector("h3").textContent;

    button.textContent = favoriteRecipes.includes(title)
      ? "❤️ Saved"
      : "🤍 Add to Favorites";

    button.addEventListener("click", function() {
      if (favoriteRecipes.includes(title)) {
        favoriteRecipes = favoriteRecipes.filter(function(item) {
          return item !== title;
        });
      } else {
        favoriteRecipes.push(title);
      }

      localStorage.setItem("favoriteRecipes", JSON.stringify(favoriteRecipes));

      button.textContent = favoriteRecipes.includes(title)
        ? "❤️ Saved"
        : "🤍 Add to Favorites";

      updateRecipeSearch();
    });

    card.appendChild(button);
  });
}

addFavoriteButtons();
  const searchText = searchBox.value.toLowerCase();

  const activeTab = document.querySelector(".tab-button.active");
  const category = activeTab ? activeTab.dataset.category : "hot";

  const recipeCards = document.querySelectorAll(".recipe-card");

  recipeCards.forEach(function(card) {
    const recipeName = card.querySelector("h3").textContent.toLowerCase();

    const matchesSearch = recipeName.includes(searchText);
   const matchesCategory = searchText !== ""
  ? true
  : category === "favorites"
    ? favoriteRecipes.includes(card.querySelector("h3").textContent)
    : card.dataset.category === category;
    card.style.display = matchesSearch && matchesCategory
      ? "block"
      : "none";
  });
}
const tabButtons = document.querySelectorAll(".tab-button");


tabButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    tabButtons.forEach(function(tab) {
      tab.classList.remove("active");
    });

    button.classList.add("active");

   
updateRecipeSearch();
  });
});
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
const ingredientsHeading = document.createElement("h3");
ingredientsHeading.textContent = "🥕 Ingredients";
recipeDetails.appendChild(ingredientsHeading);

const ingredients = document.createElement("p");
ingredients.textContent = paragraphs[1]?.textContent || "No ingredients added yet.";
recipeDetails.appendChild(ingredients);

const instructionsHeading = document.createElement("h3");
instructionsHeading.textContent = "👩‍🍳 Instructions";
recipeDetails.appendChild(instructionsHeading);

const instructions = document.createElement("p");
instructions.textContent = paragraphs[2]?.textContent || "No instructions added yet.";
recipeDetails.appendChild(instructions);
  recipeModal.style.display = "flex";
});

closeRecipe.addEventListener("click", function() {
  recipeModal.style.display = "none";
});
const chatInput = document.getElementById("chatInput");
sendChat.addEventListener("click", function() {
  const message = chatInput.value.trim().toLowerCase();

console.log("User typed:", message);

  if (message === "") return;

  const userMessage = document.createElement("p");
  userMessage.innerHTML = "<strong>You:</strong> " + message;
  chatMessages.appendChild(userMessage);

 let reply = "";

if (
  message.includes("eggs") &&
  message.includes("cheese") &&
  message.includes("flour")
) {
  reply = "You could make cheesy savory pancakes! 🧀 Mix flour, eggs, milk, and cheese into a batter, then cook in a lightly greased pan until fully cooked.";
}
else if (message.includes("banana") && message.includes("flour")) {
  reply = "You could make banana pancakes! 🍌 Mash a ripe banana, mix with flour, eggs, and milk, then cook until fully cooked.";
}
else if (message.includes("tomato") && message.includes("pasta")) {
  reply = "You could make tomato pasta! 🍝 Cook your pasta, prepare a tomato sauce, and combine them.";
}
else if (message.includes("strawberry") && message.includes("yogurt")) {
  reply = "You could make a strawberry yogurt bowl! 🍓 Mix yogurt with chopped strawberries.";
}
else if (message.includes("eggs") && message.includes("milk")) {
  reply = "You could make scrambled eggs! 🥚 Whisk eggs with a little milk and cook until fully set.";
}
else if (message.includes("what can i make") || message.includes("what can i cook")) {
  reply = "Tell me which ingredients you have, and I'll help you think of a recipe! 🍳";
}
else if (message.includes("substitute") || message.includes("instead of")) {
  reply = "Tell me which ingredient you want to replace, and I'll suggest alternatives! 🥕";
}
else if (message.includes("recipe") || message.includes("idea")) {
  reply = "How about homemade pasta, strawberry mochi, or creamy tomato soup? 🍓";
}
else if (message.includes("bake") || message.includes("oven")) {
  reply = "Remember to preheat your oven and measure your ingredients carefully! 🧁";
}
else if (message.includes("hello") || message.includes("hi")) {
  reply = "Hello! Welcome to TableTales! What are we cooking today? 💗";
}
else {
  reply = "I'd love to help! Try asking me about recipes, baking, or ingredient substitutions. 👩‍🍳";
}
  const aiMessage = document.createElement("p");
  aiMessage.innerHTML = "<strong>🤖 AI Chef:</strong> " + reply;
  chatMessages.appendChild(aiMessage);

  chatInput.value = "";
});
  



