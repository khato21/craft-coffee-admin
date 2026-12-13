import apiClient from "../api/apiClient";

// The course API returns a paginated object ({ data, metaData }) with 10 items
// per page by default. We ask for a large page and return the plain list.
const LIST_QUERY = "?pageSize=1000";

const toList = (response) =>
  Array.isArray(response) ? response : response?.data || [];

export const getCoffees = async () => {
  const response = await apiClient(`/api/v1/resource/coffees${LIST_QUERY}`, {
    method: "GET",
  });

  return toList(response);
};

export const createCoffee = ({
  title,
  ingredients,
  description,
  image,
  country,
  caffeine,
  totalPrice,
}) => {
  return apiClient("/api/v1/resource/coffees", {
    method: "POST",
    body: JSON.stringify({
      data: [
        {
          title,
          ingredients,
          description,
          image,
          country,
          caffeine,
          totalPrice,
        },
      ],
    }),
  });
};

export const deleteCoffee = (id) => {
  return apiClient(`/api/v1/resource/coffees/${id}`, {
    method: "DELETE",
  });
};

export const updateCoffee = ({
  id,
  title,
  ingredients,
  description,
  image,
  country,
  caffeine,
  totalPrice,
}) => {
  return apiClient(`/api/v1/resource/coffees/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      data: {
        title,
        ingredients,
        description,
        image,
        country,
        caffeine,
        totalPrice,
      },
    }),
  });
};
