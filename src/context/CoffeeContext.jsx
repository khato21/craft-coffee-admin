import { createContext, useState } from "react";

import {
  getCoffees,
  createCoffee,
  deleteCoffee as deleteCoffeeService,
  updateCoffee as updateCoffeeService,
} from "../services/coffeeService";
import { calculateCoffeePrice } from "../utils/priceUtils";

export const CoffeeContext = createContext();

const CoffeeProvider = ({ children }) => {
  const [coffees, setCoffees] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCoffees = async () => {
    setLoading(true);

    try {
      const response = await getCoffees();

      setCoffees(response || []);
    } finally {
      setLoading(false);
    }
  };

  // After every change we ask the server for the fresh list, instead of
  // gluing the POST response into state by hand: the API answers POST with a
  // different shape than GET, so a hand-glued item breaks the table until
  // the page is refreshed.
  const addCoffee = async (coffee) => {
    await createCoffee(coffee);

    await fetchCoffees();
  };

  const deleteCoffee = async (id) => {
    await deleteCoffeeService(id);

    setCoffees((prev) => prev.filter((item) => item.id !== id));
  };

  const updateCoffee = async (coffee) => {
    await updateCoffeeService(coffee);

    await fetchCoffees();
  };

  // When an ingredient's price changes (or it is deleted), every coffee that
  // contains it gets its saved totalPrice recalculated, so the shop never
  // shows an outdated price.
  const recalculatePricesForIngredient = async (
    ingredientId,
    allIngredients,
  ) => {
    const latestCoffees = (await getCoffees()) || [];

    const affectedCoffees = latestCoffees.filter((coffee) =>
      coffee.data?.ingredients?.includes(ingredientId),
    );

    await Promise.all(
      affectedCoffees.map((coffee) =>
        updateCoffeeService({
          id: coffee.id,
          ...coffee.data,
          totalPrice: calculateCoffeePrice(
            coffee.data.ingredients,
            allIngredients,
          ),
        }),
      ),
    );

    await fetchCoffees();
  };

  return (
    <CoffeeContext.Provider
      value={{
        coffees,
        loading,
        fetchCoffees,
        addCoffee,
        deleteCoffee,
        updateCoffee,
        recalculatePricesForIngredient,
      }}
    >
      {children}
    </CoffeeContext.Provider>
  );
};

export default CoffeeProvider;
