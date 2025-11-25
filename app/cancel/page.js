import Link from 'next/link';

export default function CancelPage() {
    return (
        <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
            <h1 style={{ color: 'var(--error)', marginBottom: '1rem' }}>Payment Cancelled</h1>
            <p style={{ marginBottom: '2rem', fontSize: '1.25rem' }}>
                Your payment was cancelled. No charges were made.
            </p>
            <Link href="/cart" className="btn btn-primary">
                Return to Cart
            </Link>
        </div>
    );
}
