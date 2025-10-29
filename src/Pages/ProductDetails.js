import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addToCart } from '../Features/cartSlice';
import '../Pages/productDetails.css'; 

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="loading">Loading product details...</p>;
  if (!product) return <p className="error">Product not found.</p>;

  return (
    <div className="product-details-container">
      <div className="product-details-card">
        <img src={product.image} alt={product.title} className="product-details-image" />
        <div className="product-details-info">
          <h2 className="product-details-title">{product.title}</h2>
          <p className="product-details-description">{product.description}</p>
          <p className="product-details-price">${product.price}</p>
          <button onClick={() => dispatch(addToCart(product))} className="add-to-cart-btn">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;


