// Fills an empty database with sample ingredients and coffees.
// Run with: npm run seed   (the course API must be running)

const API_URL = process.env.API_URL || "http://localhost:8080";
const TOKEN = process.env.VITE_BYPASS_TOKEN;
const FORCE = process.argv.includes("--force");

const BASE_COFFEE_PRICE = 2;
const DEFAULT_IMAGE =
  "https://images.pexels.com/photos/997670/pexels-photo-997670.jpeg";

// Names match utils/ingredientImages.js in the shop, so the pictures show up.
const ingredients = [
  {
    name: "Arabica Beans",
    price: 3,
    description: "Smooth beans from high-altitude farms",
    strength: "Medium",
    flavor: "Fruity",
  },
  {
    name: "Robusta Beans",
    price: 2.5,
    description: "Strong beans with a thick crema",
    strength: "Strong",
    flavor: "Earthy",
  },
  {
    name: "Whole Milk",
    price: 1.5,
    description: "Fresh milk steamed to a silky texture",
    strength: "Mild",
    flavor: "Creamy",
  },
  {
    name: "Vanilla Syrup",
    price: 1,
    description: "Syrup made with Madagascar vanilla",
    strength: "Light",
    flavor: "Sweet",
  },
  {
    name: "Caramel Syrup",
    price: 1.2,
    description: "Slow-cooked caramel syrup",
    strength: "Light",
    flavor: "Buttery",
  },
  {
    name: "Whipped Cream",
    price: 1.3,
    description: "Lightly sweetened cream, whipped fresh",
    strength: "Mild",
    flavor: "Rich",
  },
];

const coffees = [
  {
    title: "Espresso",
    ingredients: ["Arabica Beans"],
    description: "A short, intense shot with a golden crema",
    country: "Italy",
    caffeine: 65,
  },
  {
    title: "Robusta Ristretto",
    ingredients: ["Robusta Beans"],
    description: "An extra-short shot with a bold, earthy finish",
    country: "Vietnam",
    caffeine: 110,
  },
  {
    title: "Caffe Latte",
    ingredients: ["Arabica Beans", "Whole Milk"],
    description: "Espresso with plenty of steamed milk",
    country: "Italy",
    caffeine: 75,
  },
  {
    title: "Vanilla Latte",
    ingredients: ["Arabica Beans", "Whole Milk", "Vanilla Syrup"],
    description: "A latte sweetened with vanilla syrup",
    country: "United States",
    caffeine: 75,
  },
  {
    title: "Caramel Macchiato",
    ingredients: ["Arabica Beans", "Whole Milk", "Caramel Syrup"],
    description: "Milk marked with espresso and a caramel drizzle",
    country: "United States",
    caffeine: 75,
  },
  {
    title: "Viennese Coffee",
    ingredients: ["Robusta Beans", "Whipped Cream"],
    description: "Strong coffee topped with a cap of whipped cream",
    country: "Austria",
    caffeine: 100,
  },
];

const request = async (path, options = {}) => {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-bypass-token": TOKEN,
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(`${response.status} ${path}: ${data?.message || "error"}`);
  }

  return data;
};

// The API returns { data, metaData }; older versions returned a plain list.
const getAll = async (resource) => {
  const response = await request(`/api/v1/resource/${resource}?pageSize=1000`);

  return Array.isArray(response) ? response : response?.data || [];
};

const create = (resource, item) =>
  request(`/api/v1/resource/${resource}`, {
    method: "POST",
    body: JSON.stringify({ data: [item] }),
  });

const seed = async () => {
  if (!TOKEN) {
    throw new Error("VITE_BYPASS_TOKEN is missing. Check the .env file.");
  }

  const [existingIngredients, existingCoffees] = await Promise.all([
    getAll("ingredients"),
    getAll("coffees"),
  ]);

  if ((existingIngredients.length || existingCoffees.length) && !FORCE) {
    console.log(
      `The database already has ${existingIngredients.length} ingredients and ${existingCoffees.length} coffees.`,
    );
    console.log(
      "Nothing was added. To add the sample data anyway: npm run seed -- --force",
    );
    return;
  }

  for (const ingredient of ingredients) {
    await create("ingredients", ingredient);
  }
  console.log(`Added ${ingredients.length} ingredients.`);

  // Coffees store ingredient ids, so read the ingredients back to find them.
  const savedIngredients = await getAll("ingredients");

  const findIngredient = (name) => {
    const found = savedIngredients.find((item) => item.data?.name === name);

    if (!found) {
      throw new Error(`Ingredient "${name}" was not found after saving.`);
    }

    return found;
  };

  for (const coffee of coffees) {
    const coffeeIngredients = coffee.ingredients.map(findIngredient);

    const totalPrice =
      Math.round(
        (BASE_COFFEE_PRICE +
          coffeeIngredients.reduce(
            (sum, item) => sum + Number(item.data.price),
            0,
          )) *
          100,
      ) / 100;

    await create("coffees", {
      ...coffee,
      ingredients: coffeeIngredients.map((item) => item.id),
      image: DEFAULT_IMAGE,
      totalPrice,
    });
  }
  console.log(`Added ${coffees.length} coffees.`);
};

seed().catch((error) => {
  console.error("Seeding failed:", error.message);
  process.exit(1);
});
