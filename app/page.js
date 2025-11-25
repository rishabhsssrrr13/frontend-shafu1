import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import prisma from '@/lib/prisma';
import styles from './page.module.css';

async function getProducts() {
    try {
        const products = await prisma.product.findMany();
        return products;
    } catch (error) {
        console.error('Failed to fetch products:', error);
        return [];
    }
}

export default async function Home() {
    const products = await getProducts();

    return (
        <main>
            <Hero />
            <section className={`container ${styles.section}`}>
                <h2 className={styles.sectionTitle}>Featured Products</h2>
                <div className={styles.grid}>
                    {products.length > 0 ? (
                        products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    ) : (
                        <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                            No products found. Please seed the database.
                        </p>
                    )}
                </div>
            </section>
        </main>
    );
}
