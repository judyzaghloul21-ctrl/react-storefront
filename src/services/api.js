import { MOCK_PRODUCTS, MOCK_CATEGORIES } from '../data/mockProducts.js';

export const fetchProducts = async () => {
  return MOCK_PRODUCTS;
};

export const fetchProductById = async (id) => {
  const numericId = Number(id);
  const found = MOCK_PRODUCTS.find((p) => p.id === numericId);
  return found || MOCK_PRODUCTS[0];
};

export const fetchCategories = async () => {
  return MOCK_CATEGORIES;
};

export const fetchProductsByCategory = async (category) => {
  if (!category) return MOCK_PRODUCTS;
  return MOCK_PRODUCTS.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
};
