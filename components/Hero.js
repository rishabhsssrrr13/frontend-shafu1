import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className="container">
                <h1 className={styles.title}>
                    Future of Shopping <br />
                    <span>Is Here</span>
                </h1>
                <p className={styles.subtitle}>
                    Discover our curated collection of premium electronics and accessories.
                    Designed for the modern lifestyle.
                </p>
                <div className={styles.cta}>
                    <Link href="/products" className="btn btn-primary">
                        Shop Now
                    </Link>
                </div>
            </div>
        </section>
    );
}
