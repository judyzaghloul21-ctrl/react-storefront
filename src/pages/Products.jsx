import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchProducts, fetchCategories, fetchProductsByCategory } from '../services/api';
import { ProductCard } from '../components/ProductCard';
import { SkeletonProductCard } from '../components/Skeleton';
import { Search } from 'lucide-react';

// Debounce hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

export const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const { data: categories, isLoading: isCategoriesLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories
  });

  const { data: allProducts, isLoading: isProductsLoading, isError: isProductsError } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts
  });

  const { data: categoryProducts, isLoading: isCategoryLoading } = useQuery({
    queryKey: ['products', 'category', selectedCategory],
    queryFn: () => fetchProductsByCategory(selectedCategory),
    enabled: !!selectedCategory,
  });

  const isLoading = isProductsLoading || isCategoryLoading;
  
  // Decide which products to display
  let productsToDisplay = selectedCategory ? categoryProducts : allProducts;
  
  // Apply search filter
  if (productsToDisplay && debouncedSearchQuery) {
    productsToDisplay = productsToDisplay.filter(p => 
      p.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
    );
  }

  return (
    <div className="container py-8 mt-8">
      <div className="flex-between" style={{ marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <h1>All Products</h1>
        
        <div className="search-container">
          <Search size={20} className="search-icon-inside" style={{ display: 'block' }} />
          <input 
            type="text" 
            className="search-input active" 
            placeholder="Search products..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex products-grid-layout" style={{ gap: '48px', alignItems: 'flex-start' }}>
        <aside className="sidebar">
          <div className="filter-group">
            <h3 className="filter-title">Categories</h3>
            {isCategoriesLoading ? (
               <div className="text-muted">Loading categories...</div>
            ) : (
              <>
                <label className="checkbox-label">
                  <input 
                    type="radio" 
                    name="category" 
                    checked={selectedCategory === ''} 
                    onChange={() => setSelectedCategory('')} 
                  />
                  All
                </label>
                {categories?.map(category => (
                  <label key={category} className="checkbox-label">
                    <input 
                      type="radio" 
                      name="category" 
                      checked={selectedCategory === category} 
                      onChange={() => setSelectedCategory(category)} 
                    />
                    <span style={{ textTransform: 'capitalize' }}>{category}</span>
                  </label>
                ))}
              </>
            )}
          </div>
        </aside>

        <main style={{ flex: 1 }}>
          <div className="grid products-grid" style={{ marginTop: 0 }}>
            {isLoading && Array.from({ length: 8 }).map((_, i) => <SkeletonProductCard key={i} />)}
            {isProductsError && <p className="text-muted col-span-full">Failed to load products.</p>}
            
            {!isLoading && !isProductsError && productsToDisplay?.length === 0 && (
              <p className="text-muted col-span-full">No products found matching your criteria.</p>
            )}
            
            {!isLoading && !isProductsError && productsToDisplay?.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};
