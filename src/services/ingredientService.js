import apiClient from "../api/apiClient";

// The course API returns a paginated object ({ data, metaData }) with 10 items
// per page by default. We ask for a large page and return the plain list.
const LIST_QUERY = "?pageSize=1000";

const toList = (response) =>
  Array.isArray(response) ? response : response?.data || [];

export const getIngredients = async () => {
  const response = await apiClient(
    `/api/v1/resource/ingredients${LIST_QUERY}`,
    {
      method: "GET",
    },
  );

  return toList(response);
};

export const createIngredient = ({
  name,
  price,
  description,
  strength,
  flavor,
}) => {
  return apiClient("/api/v1/resource/ingredients", {
    method: "POST",
    body: JSON.stringify({
      data: [
        {
          name,
          price,
          description,
          strength,
          flavor,
        },
      ],
    }),
  });
};

export const deleteIngredient = (id) => {
  return apiClient(`/api/v1/resource/ingredients/${id}`, {
    method: "DELETE",
  });
};

export const updateIngredient = ({
  id,
  name,
  price,
  description,
  strength,
  flavor,
}) => {
  return apiClient(`/api/v1/resource/ingredients/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      data: {
        name,
        price,
        description,
        strength,
        flavor,
      },
    }),
  });
};
