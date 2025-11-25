import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import styles from './page.module.css';

export default function ProductsPage() {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>All Products</h1>
            <div className={styles.grid}>
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}
