import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { ProductCard } from './ProductCard';
import { CartProvider } from '../context/CartContext';
import * as CartContextModule from '../context/CartContext';

describe('ProductCard Component', () => {
  const mockProduct = {
    id: 1,
    title: 'Test Product',
    price: 99.99,
    category: 'electronics',
    image: 'https://test.com/image.jpg',
    rating: { rate: 4.5, count: 10 }
  };

  const renderWithProviders = (component) => {
    return render(
      <BrowserRouter>
        <CartProvider>
          {component}
        </CartProvider>
      </BrowserRouter>
    );
  };

  it('renders product information correctly', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('electronics')).toBeInTheDocument();
    expect(screen.getByText('$99.99')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Test Product' })).toHaveAttribute('src', mockProduct.image);
  });

  it('calls addToCart when Add to Cart button is clicked', () => {
    const mockAddToCart = vi.fn();
    vi.spyOn(CartContextModule, 'useCart').mockReturnValue({
      addToCart: mockAddToCart
    });

    render(
      <BrowserRouter>
        <ProductCard product={mockProduct} />
      </BrowserRouter>
    );

    const addButton = screen.getByText('Add to Cart');
    fireEvent.click(addButton);

    expect(mockAddToCart).toHaveBeenCalledWith(mockProduct);
  });
});
