import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";
import NotFoundMessage from "../../components/NotFoundMessage/NotFoundMessage";

import { IngredientContext } from "../../context/IngredientContext";
import { CoffeeContext } from "../../context/CoffeeContext";

const UpdateIngredientPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { ingredients, loading, updateIngredient, fetchIngredients } =
    useContext(IngredientContext);

  const { recalculatePricesForIngredient } = useContext(CoffeeContext);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [strength, setStrength] = useState("");
  const [flavor, setFlavor] = useState("");

  useEffect(() => {
    if (!ingredients.length) {
      fetchIngredients();
    }
  }, []);

  const ingredient = ingredients.find((item) => item.id === id);

  useEffect(() => {
    if (!ingredient) return;

    setName(ingredient.data.name);
    setPrice(ingredient.data.price);
    setDescription(ingredient.data.description);
    setStrength(ingredient.data.strength);
    setFlavor(ingredient.data.flavor);
  }, [ingredient]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!ingredient) {
    return (
      <NotFoundMessage
        title="Ingredient not found."
        buttonText="Back to Ingredients"
        onBack={() => navigate("/ingredients")}
      />
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !name.trim() ||
      !price.toString().trim() ||
      !description.trim() ||
      !strength.trim() ||
      !flavor.trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }

    const numericPrice = Number(price);

    if (Number.isNaN(numericPrice)) {
      alert("Price must be a valid number.");
      return;
    }

    if (numericPrice <= 0) {
      alert("Price must be greater than 0.");
      return;
    }

    await updateIngredient({
      id,
      name,
      price: numericPrice,
      description,
      strength,
      flavor,
    });

    const previousPrice = Number(
      ingredients.find((item) => item.id === id)?.data?.price,
    );

    if (previousPrice !== numericPrice) {
      const updatedIngredients = ingredients.map((item) =>
        item.id === id
          ? { ...item, data: { ...item.data, price: numericPrice } }
          : item,
      );

      await recalculatePricesForIngredient(id, updatedIngredients);
    }

    await fetchIngredients();

    navigate("/ingredients");
  };

  return (
    <div>
      <h2>Update Ingredient</h2>

      <form onSubmit={handleSubmit}>
        <Input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Name"
        />

        <Input
          type="number"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          placeholder="Price"
        />

        <Input
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Description"
        />

        <Input
          value={strength}
          onChange={(event) => setStrength(event.target.value)}
          placeholder="Strength"
        />

        <Input
          value={flavor}
          onChange={(event) => setFlavor(event.target.value)}
          placeholder="Flavor"
        />

        <Button type="submit">Update</Button>
      </form>
    </div>
  );
};

export default UpdateIngredientPage;
