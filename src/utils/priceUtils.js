const BASE_COFFEE_PRICE = 2;

// Coffee price in GEL: 2 + the sum of its ingredients' prices.
export const calculateCoffeePrice = (
  ingredientIds = [],
  allIngredients = [],
) => {
  const ingredientsPrice = allIngredients
    .filter((ingredient) => ingredientIds.includes(ingredient.id))
    .reduce((total, ingredient) => total + Number(ingredient.data.price), 0);

  return BASE_COFFEE_PRICE + ingredientsPrice;
};
