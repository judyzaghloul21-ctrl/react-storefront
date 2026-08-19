import { MOCK_PRODUCTS, MOCK_CATEGORIES } from '../data/mockProducts.js';

export const API_BASE_URL = 'https://fakestoreapi.com';

const fetchWithTimeout = async (url, options = {}, timeoutMs = 2500) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    return await response.json();
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
};

export const fetchProducts = async () => {
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/products`);
    if (Array.isArray(data) && data.length > 0) {
      return data;
    }
    return MOCK_PRODUCTS;
  } catch (error) {
    console.warn('Live API unreachable, using resilient catalog fallback:', error.message);
    return MOCK_PRODUCTS;
  }
};

export const fetchProductById = async (id) => {
  const numericId = Number(id);
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/products/${id}`);
    if (data && data.id) {
      return data;
    }
    const found = MOCK_PRODUCTS.find((p) => p.id === numericId);
    return found || MOCK_PRODUCTS[0];
  } catch (error) {
    console.warn(`Live API unreachable for product #${id}, using resilient catalog fallback:`, error.message);
    const found = MOCK_PRODUCTS.find((p) => p.id === numericId);
    return found || MOCK_PRODUCTS[0];
  }
};

export const fetchCategories = async () => {
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/products/categories`);
    if (Array.isArray(data) && data.length > 0) {
      return data;
    }
    return MOCK_CATEGORIES;
  } catch (error) {
    console.warn('Live API unreachable for categories, using resilient category fallback:', error.message);
    return MOCK_CATEGORIES;
  }
};

export const fetchProductsByCategory = async (category) => {
  if (!category) return fetchProducts();
  try {
    const data = await fetchWithTimeout(`${API_BASE_URL}/products/category/${encodeURIComponent(category)}`);
    if (Array.isArray(data) && data.length > 0) {
      return data;
    }
    return MOCK_PRODUCTS.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  } catch (error) {
    console.warn(`Live API unreachable for category ${category}, using resilient catalog fallback:`, error.message);
    return MOCK_PRODUCTS.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }
};
