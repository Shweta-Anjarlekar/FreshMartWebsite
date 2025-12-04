import React from 'react';
import ProductCard from './ProductCard';

function Fruit() {
  const fruits = [
    { name: 'Apple', price: 120, img: 'https://plus.unsplash.com/premium_photo-1661322640130-f6a1e2c36653?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YXBwbGV8ZW58MHx8MHx8fDA%3D&fm=jpg&q=60&w=3000' },
    { name: 'Banana', price: 60, img: 'https://img.freepik.com/free-photo/view-banana-fruits_23-2150823149.jpg' },
    { name: 'Mango', price: 150, img: 'https://media.istockphoto.com/id/1334291033/photo/ripe-yellow-mango-on-a-banana-leaf.jpg?s=612x612&w=0&k=20&c=4HR05jjAg9VD1yRVPETTI9rMtT4sjbu-axyPuRBWaxs=' },
    { name: 'Orange', price: 90, img: 'https://cdn.britannica.com/24/174524-050-A851D3F2/Oranges.jpg' },
  ];

  return (
    <div className="products-grid">
      {fruits.map((f, i) => (
        <ProductCard key={i} name={f.name} price={f.price} img={f.img} />
      ))}
    </div>
  );
}

export default Fruit;
