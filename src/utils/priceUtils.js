const BASE_COFFEE_PRICE = 2;

// Coffee price in GEL: 2 + the sum of its ingredients' prices.
export const calculateCoffeePrice = (
  ingredientIds = [],
  allIngredients = [],
) => {
  const ingredientsPrice = allIngredients
    .filter((ingredient) => ingredientIds.includes(ingredient.id))
    .reduce((total, ingredient) => total + Number(ingredient.data.price), 0);

  // Rounded to tetri, so 7.7 never shows up as 7.699999.
  return Math.round((BASE_COFFEE_PRICE + ingredientsPrice) * 100) / 100;
};
