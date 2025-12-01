import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import DishResult from '../components/DishResult';

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const { dish, uploadedImage } = location.state || {};

  // Nếu không có data, redirect về home
  useEffect(() => {
    if (!dish) {
      navigate('/');
    }
  }, [dish, navigate]);

  // Hiển thị loading hoặc null trong khi redirect
  if (!dish) {
    return null;
  }

  const handleReset = () => {
    navigate('/');
  };

  return (
    <DishResult 
      dish={dish} 
      uploadedImage={uploadedImage}
      onReset={handleReset} 
    />
  );
}

export default ResultPage;

