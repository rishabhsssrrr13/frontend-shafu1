import { products } from '@/data/products';
import styles from './page.module.css';
import Link from 'next/link';
import AddToCartButton from '@/components/AddToCartButton';

async function getProduct(id) {
    return products.find((p) => p.id === parseInt(id));
}

export default async function ProductPage({ params }) {
    const { id } = await params;
    const product = await getProduct(id);

    if (!product) {
        return (
            <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
                <h1>Product not found</h1>
                <Link href="/" style={{ color: 'var(--secondary)', textDecoration: 'underline' }}>
                    Back to Home
                </Link>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.wrapper}>
                <div className={styles.imageWrapper}>
                    <img
                        src={product.image}
                        alt={product.title}
                        className={styles.image}
                    />
                </div>
                <div className={styles.info}>
                    <span className={styles.category}>{product.category}</span>
                    <h1 className={styles.title}>{product.title}</h1>
                    <div className={styles.price}>${product.price.toFixed(2)}</div>
                    <p className={styles.description}>{product.description}</p>
                    <AddToCartButton product={product} className={styles.addToCart} />
                </div>
            </div>
        </div>
    );
}
