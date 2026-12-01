import React from 'react';
import Button from '../Button/Button';
import './ProductCard.css';

interface ProductCardProps {
  name: string;
  price: string;
  image: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, price, image }) => (
  <article className="product-card">
    <div className="product-card__image">
      <img src={image} alt={name} />
    </div>
    <div className="product-card__name">{name}</div>
    <div className="product-card__price">{price}</div>
    <Button label="Buy" className="product-card__button" />
  </article>
);

export default ProductCard;
