"use client";

import { useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function SuccessPage() {
    const { cart, removeFromCart } = useCart();

    useEffect(() => {
        // Clear cart on success
        // Note: In a real app, you'd verify the session_id from Stripe first
        cart.forEach(item => removeFromCart(item.id));
    }, []);

    return (
        <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
            <h1 style={{ color: 'var(--success)', marginBottom: '1rem' }}>Payment Successful!</h1>
            <p style={{ marginBottom: '2rem', fontSize: '1.25rem' }}>
                Thank you for your purchase. Your order has been confirmed.
            </p>
            <Link href="/" className="btn btn-primary">
                Continue Shopping
            </Link>
        </div>
    );
}
