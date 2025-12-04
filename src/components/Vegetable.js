import React from 'react';
import ProductCard from './ProductCard';

function Vegetable() {
  const vegetables = [
    { name: 'Tomato', price: 40, img: 'https://images-prod.healthline.com/hlcmsresource/images/AN_images/tomatoes-1296x728-feature.jpg' },
    { name: 'Carrot', price: 60, img: 'https://media.istockphoto.com/id/185275579/photo/bundles-of-organic-carrots-with-the-stems-still-attached.jpg?s=612x612&w=0&k=20&c=OIdIDUtDF9jxpCFnZlb7ld5tOj8pDMol1XIcfsHFlEk=' },
    { name: 'Potato', price: 30, img: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG90YXRvfGVufDB8fDB8fHww&fm=jpg&q=60&w=3000' },
    { name: 'Broccoli', price: 90, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ37T_XU37JvUYKuoFMrwHSNwMuV393UxU6w&s' },
  ];

  return (
    <div className="products-grid">
      {vegetables.map((v, i) => (
        <ProductCard key={i} name={v.name} price={v.price} img={v.img} />
      ))}
    </div>
  );
}

export default Vegetable;
