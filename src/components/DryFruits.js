import React from 'react';
import ProductCard from './ProductCard';

function DryFruits() {
  const dryfruits = [
    { name: 'Almonds', price: 500, img: 'https://media.istockphoto.com/id/1153088551/photo/almond-backgrounds-nut-food-textured-harvesting.jpg?s=612x612&w=0&k=20&c=VAU9zHx15bpgLzLt-uaeAfsySP1lnFeb7LGybYESaXA=' },
    { name: 'Cashews', price: 600, img: 'https://krishival.com/cdn/shop/files/Normal_3.jpg?v=1700222878&width=5205' },
    { name: 'Raisins', price: 250, img: 'https://www.dryfruitsgallery.com/wp-content/uploads/2024/06/indian-raisin-kishmish-premium-long-Dry-Fruits-Gallery.jpg' },
    { name: 'Walnuts', price: 700, img: 'https://mdpiblog.wordpress.sciforum.net/wp-content/uploads/sites/4/2023/01/walnuts.jpg' },
  ];

  return (
    <div className="products-grid">
      {dryfruits.map((d, i) => (
        <ProductCard key={i} name={d.name} price={d.price} img={d.img} />
      ))}
    </div>
  );
}

export default DryFruits;
