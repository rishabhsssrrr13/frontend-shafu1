import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.column}>
                        <h4>NextShop</h4>
                        <p style={{ color: '#94A3B8', lineHeight: '1.6' }}>
                            Premium electronics and accessories for the modern lifestyle.
                        </p>
                    </div>
                    <div className={styles.column}>
                        <h4>Shop</h4>
                        <ul>
                            <li><a href="/products">All Products</a></li>
                            <li><a href="#">New Arrivals</a></li>
                            <li><a href="#">Best Sellers</a></li>
                        </ul>
                    </div>
                    <div className={styles.column}>
                        <h4>Support</h4>
                        <ul>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Shipping</a></li>
                            <li><a href="#">Returns</a></li>
                        </ul>
                    </div>
                    <div className={styles.column}>
                        <h4>Social</h4>
                        <ul>
                            <li><a href="#">Twitter</a></li>
                            <li><a href="#">Instagram</a></li>
                            <li><a href="#">Facebook</a></li>
                        </ul>
                    </div>
                </div>
                <div className={styles.copyright}>
                    &copy; {new Date().getFullYear()} NextShop. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
