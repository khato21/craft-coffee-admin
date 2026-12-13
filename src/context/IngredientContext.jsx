import { createContext, useState } from "react";

import {
  getIngredients,
  createIngredient,
  deleteIngredient as deleteIngredientService,
  updateIngredient as updateIngredientService,
} from "../services/ingredientService";

export const IngredientContext = createContext();

const IngredientProvider = ({ children }) => {
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchIngredients = async () => {
    setLoading(true);

    try {
      const response = await getIngredients();

      setIngredients(response || []);
    } finally {
      setLoading(false);
    }
  };

  // After every change we ask the server for the fresh list (see the note
  // in CoffeeContext): the POST/PUT responses don't look like GET items.
  const addIngredient = async (ingredient) => {
    await createIngredient(ingredient);

    await fetchIngredients();
  };

  const deleteIngredient = async (id) => {
    await deleteIngredientService(id);

    setIngredients((prev) => prev.filter((item) => item.id !== id));
  };

  const updateIngredient = async (ingredient) => {
    await updateIngredientService(ingredient);

    await fetchIngredients();
  };

  return (
    <IngredientContext.Provider
      value={{
        ingredients,
        loading,
        fetchIngredients,
        addIngredient,
        deleteIngredient,
        updateIngredient,
      }}
    >
      {children}
    </IngredientContext.Provider>
  );
};

export default IngredientProvider;
