"use client";

import Link from 'next/link';
import styles from './ProductCard.module.css';
import { useCart } from '@/context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className={styles.card}>
      <Link href={`/products/${product.id}`} className={styles.imageWrapper}>
        <img
          src={product.image}
          alt={product.title}
          className={styles.image}
        />
      </Link>
      <div className={styles.content}>
        <span className={styles.category}>{product.category}</span>
        <Link href={`/products/${product.id}`}>
          <h3 className={styles.title}>{product.title}</h3>
        </Link>
        <div className={styles.price}>${product.price.toFixed(2)}</div>
        <div className={styles.actions}>
          <button
            className={styles.addToCart}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
