"use client";

import Link from 'next/link';
import styles from './Navbar.module.css';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          Next<span>Shop</span>
        </Link>
        <div className={styles.navLinks}>
          <Link href="/" className={styles.link}>Home</Link>
          <Link href="/products" className={styles.link}>Products</Link>
          <Link href="/cart" className={styles.cartBtn}>
            Cart
            <span className={styles.cartCount}>{cartCount}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
