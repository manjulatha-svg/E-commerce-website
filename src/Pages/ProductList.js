import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../Features/productsSlice.js';
import { addToCart } from '../Features/cartSlice.js';
import { Link } from 'react-router-dom';
import '../Pages/productList.css'; 

const ProductList = () => {
  const dispatch = useDispatch();
  const { products } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="product-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <img src={product.image} alt={product.title} className="product-image" />
          <h3 className="product-title">{product.title}</h3>
          <p className="product-price">${product.price}</p>
          <div className="product-actions">
            <Link to={`/product/${product.id}`} className="view-details">
              View Details
            </Link>
            <button
              onClick={() => dispatch(addToCart(product))}
              className="add-to-cart"
            >
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
