import { useState, useEffect } from 'react';
import type { Product } from './types';
import * as api from './api';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import './App.css';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await api.getProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch products');
      console.error(err);
    }
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsFormVisible(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsFormVisible(true);
  };

  const handleDeleteProduct = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.deleteProduct(id);
        fetchProducts();
      } catch (err) {
        setError('Failed to delete product');
        console.error(err);
      }
    }
  };

  const handleSubmit = async (product: Product) => {
    try {
      if (product.id) {
        await api.updateProduct(product.id, product);
      } else {
        await api.createProduct(product);
      }
      setIsFormVisible(false);
      fetchProducts();
    } catch (err) {
      setError('Failed to save product');
      console.error(err);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>Product Management</h1>
        <button onClick={handleAddProduct} className="btn-primary">Add Product</button>
      </header>

      {error && <div className="error">{error}</div>}

      {isFormVisible && (
        <ProductForm 
          product={editingProduct} 
          onSubmit={handleSubmit} 
          onCancel={() => setIsFormVisible(false)} 
        />
      )}

      <ProductList 
        products={products} 
        onEdit={handleEditProduct} 
        onDelete={handleDeleteProduct} 
      />
    </div>
  );
}

export default App;
