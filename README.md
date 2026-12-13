# Craft Coffee Admin

The admin panel for Craft Coffee, a Skillwill React course group project. Staff manage the coffees and ingredients that the shop shows to customers.

The customer-facing shop: [craft-coffee-shop](https://github.com/khato21/craft-coffee-shop)

## Features

- **Coffees:** a table to list, create, update and delete coffees, including their ingredients, country, caffeine level and image.
- **Ingredients:** list, create, update and delete ingredients with price, strength and flavor.
- **Coffee prices:** each coffee's price (2 GEL + its ingredients) is calculated on save and stored as `totalPrice`, shown in the coffees table. When an ingredient's price changes or it is deleted, the prices of all coffees that contain it are recalculated automatically.
- **Ingredient picker:** a searchable multi-select (react-select) for choosing a coffee's ingredients.
- **Admin layout:** sidebar navigation and tables for coffees and ingredients.
- **Error handling:** "not found" messages for invalid IDs.

## Architecture

- **`api/apiClient.js`:** one place for what every request shares: headers, the access token and error handling.
- **`services/`:** one file per resource (`coffeeService`, `ingredientService`).
- **`context/`:** separate providers for coffees and ingredients.
- **Components and pages:** each in its own folder with a matching CSS Module.

## Tech stack

React 19, React Router, Context API, react-select, CSS Modules, lucide-react, Vite, Oxlint, Prettier.

## Getting started

The app expects the course API running on `http://localhost:8080` (proxied by Vite).

```bash
npm install
cp .env.example .env   # then add your VITE_BYPASS_TOKEN
npm run dev
```
