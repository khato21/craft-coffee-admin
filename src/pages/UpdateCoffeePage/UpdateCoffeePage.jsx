import { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";

import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";
import NotFoundMessage from "../../components/NotFoundMessage/NotFoundMessage";

import { CoffeeContext } from "../../context/CoffeeContext";
import { IngredientContext } from "../../context/IngredientContext";
import { calculateCoffeePrice } from "../../utils/priceUtils";

const UpdateCoffeePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    coffees,
    loading: coffeeLoading,
    updateCoffee,
    fetchCoffees,
  } = useContext(CoffeeContext);

  const {
    ingredients,
    loading: ingredientLoading,
    fetchIngredients,
  } = useContext(IngredientContext);

  const [title, setTitle] = useState("");
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [country, setCountry] = useState("");
  const [caffeine, setCaffeine] = useState("");

  useEffect(() => {
    fetchCoffees();
    fetchIngredients();
  }, []);

  const coffee = coffees.find((item) => item.id === id);

  const ingredientOptions = useMemo(() => {
    return ingredients.map((ingredient) => ({
      value: ingredient.id,
      label: ingredient.data.name,
    }));
  }, [ingredients]);

  useEffect(() => {
    if (!coffee) return;

    setTitle(coffee.data.title);
    setDescription(coffee.data.description);
    setImage(coffee.data.image);
    setCountry(coffee.data.country);
    setCaffeine(coffee.data.caffeine);
  }, [coffee]);

  useEffect(() => {
    if (!coffee) return;
    if (ingredientOptions.length === 0) return;

    const selected = ingredientOptions.filter((option) =>
      coffee.data.ingredients.includes(option.value),
    );

    setSelectedIngredients(selected);
  }, [coffee, ingredientOptions]);

  if (coffeeLoading || ingredientLoading) {
    return <h2>Loading...</h2>;
  }

  if (!coffee) {
    return (
      <NotFoundMessage
        title="Coffee not found."
        buttonText="Back to Coffees"
        onBack={() => navigate("/coffees")}
      />
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !title.trim() ||
      !description.trim() ||
      !image.trim() ||
      !country.trim() ||
      !caffeine.toString().trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (selectedIngredients.length === 0) {
      alert("Please select at least one ingredient.");
      return;
    }

    const numericCaffeine = Number(caffeine);

    if (Number.isNaN(numericCaffeine)) {
      alert("Caffeine must be a valid number.");
      return;
    }

    if (numericCaffeine < 0) {
      alert("Caffeine cannot be negative.");
      return;
    }

    if (numericCaffeine > 200) {
      alert("Caffeine cannot be greater than 200.");
      return;
    }

    const ingredientIds = selectedIngredients.map((item) => item.value);

    await updateCoffee({
      id,
      title,
      ingredients: ingredientIds,
      description,
      image,
      country,
      caffeine: numericCaffeine,
      totalPrice: calculateCoffeePrice(ingredientIds, ingredients),
    });

    navigate("/coffees");
  };

  return (
    <div>
      <h2>Update Coffee</h2>

      <form onSubmit={handleSubmit}>
        <Input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Title"
        />

        <div style={{ marginBottom: "20px" }}>
          <Select
            isMulti
            options={ingredientOptions}
            value={selectedIngredients}
            onChange={(selected) => setSelectedIngredients(selected || [])}
            placeholder="Select Ingredients..."
          />
        </div>

        <Input
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Description"
        />

        <Input
          value={image}
          onChange={(event) => setImage(event.target.value)}
          placeholder="Image"
        />

        <Input
          value={country}
          onChange={(event) => setCountry(event.target.value)}
          placeholder="Country"
        />

        <Input
          value={caffeine}
          onChange={(event) => setCaffeine(event.target.value)}
          placeholder="Caffeine"
          type="number"
        />

        <Button type="submit">Update</Button>
      </form>
    </div>
  );
};

export default UpdateCoffeePage;
