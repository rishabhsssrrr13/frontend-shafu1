"use client";

import { useCart } from '@/context/CartContext';
import styles from './ProductCard.module.css'; // Reusing styles for consistency or pass as prop

export default function AddToCartButton({ product, className }) {
    const { addToCart } = useCart();

    return (
        <button
            className={className}
            onClick={() => addToCart(product)}
        >
            Add to Cart
        </button>
    );
}
