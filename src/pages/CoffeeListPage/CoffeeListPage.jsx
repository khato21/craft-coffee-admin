import { useContext, useEffect } from "react";
import { Link } from "react-router-dom";

import Button from "../../components/Button/Button";
import AdminTable from "../../components/AdminTable/AdminTable";
import { CoffeeContext } from "../../context/CoffeeContext";
import { IngredientContext } from "../../context/IngredientContext";
import { calculateCoffeePrice } from "../../utils/priceUtils";

import styles from "./CoffeeListPage.module.css";

const CoffeeListPage = () => {
  const { coffees, fetchCoffees, deleteCoffee } = useContext(CoffeeContext);
  const { ingredients, fetchIngredients } = useContext(IngredientContext);

  // The admin table shows ingredient names, so this page needs both lists.
  useEffect(() => {
    fetchCoffees();
    fetchIngredients();
  }, []);

  const getIngredientNames = (ids = []) =>
    ingredients
      .filter((ingredient) => ids.includes(ingredient.id))
      .map((ingredient) => ingredient.data.name)
      .join(", ");

  const tableData = [...coffees].reverse().map((item, index) => ({
    id: index + 1,
    originalId: item.id,
    image: (
      <img
        className={styles.thumbnail}
        src={item.data?.image}
        alt={item.data?.title}
      />
    ),
    title: item.data?.title,
    ingredients: getIngredientNames(item.data?.ingredients),
    description: item.data?.description,
    country: item.data?.country,
    caffeine: item.data?.caffeine,
    // Coffees saved before totalPrice existed get their price calculated here.
    totalPrice: `${
      item.data?.totalPrice ??
      calculateCoffeePrice(item.data?.ingredients, ingredients)
    } ₾`,
  }));

  const columns = [
    { key: "id", title: "ID" },
    { key: "image", title: "Image" },
    { key: "title", title: "Title" },
    { key: "ingredients", title: "Ingredients" },
    { key: "description", title: "Description" },
    { key: "country", title: "Country" },
    { key: "caffeine", title: "Caffeine (mg)" },
    { key: "totalPrice", title: "Total Price" },
  ];

  const actions = (item) => (
    <>
      <Link to={`/coffees/update/${item.originalId}`}>
        <Button variant="info">Edit</Button>
      </Link>

      <Button variant="danger" onClick={() => deleteCoffee(item.originalId)}>
        Delete
      </Button>
    </>
  );

  return (
    <AdminTable
      title="Coffees"
      createButton={
        <Link to="/coffees/create">
          <Button>Create Coffee</Button>
        </Link>
      }
      columns={columns}
      data={tableData}
      actions={actions}
    />
  );
};

export default CoffeeListPage;
