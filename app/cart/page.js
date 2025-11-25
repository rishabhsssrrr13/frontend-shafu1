"use client";

import { useCart } from '@/context/CartContext';
import styles from './page.module.css';
import Link from 'next/link';

export default function CartPage() {
    const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className={styles.container}>
                <h1 className={styles.title}>Your Cart</h1>
                <div className={styles.emptyCart}>
                    <p>Your cart is empty.</p>
                    <Link href="/products" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                        Start Shopping
                    </Link>
                </div>
            </div>
        );
    }

    const handleCheckout = async () => {
        try {
            // 1️⃣ - Create Order on backend
            const response = await fetch('/api/razorpay', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ items: cart }),
            });

            const data = await response.json();

            if (data.error) {
                console.error("Server Error:", data.error);
                alert("Checkout failed");
                return;
            }

            // 2️⃣ - Load Razorpay script
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";

            script.onload = () => {
                const options = {
                    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, // frontend key
                    amount: data.amount,
                    currency: data.currency,
                    order_id: data.id,
                    name: "NextShop",
                    description: "Order Payment",
                    handler: function (response) {
                        alert("Payment Successful!");
                        console.log("Payment ID:", response.razorpay_payment_id);
                        console.log("Order ID:", response.razorpay_order_id);
                    },
                    prefill: {
                        name: "Customer",
                        email: "test@example.com",
                    },
                    theme: {
                        color: "#007bff",
                    },
                };

                const rzp = new window.Razorpay(options);
                rzp.open();
            };

            script.onerror = () => {
                alert("Failed to load Razorpay SDK");
            };

            document.body.appendChild(script);

        } catch (error) {
            console.error("Checkout Error:", error);
            alert("Checkout failed");
        }
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Your Cart</h1>

            <div className={styles.cartList}>
                {cart.map((item) => (
                    <div key={item.id} className={styles.cartItem}>
                        <img src={item.image} alt={item.title} className={styles.itemImage} />
                        <div className={styles.itemInfo}>
                            <h3 className={styles.itemTitle}>{item.title}</h3>
                            <div className={styles.itemPrice}>${item.price.toFixed(2)}</div>
                        </div>

                        <div className={styles.quantityControls}>
                            <button
                                className={styles.qtyBtn}
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                                -
                            </button>
                            <span>{item.quantity}</span>
                            <button
                                className={styles.qtyBtn}
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                                +
                            </button>
                        </div>

                        <button
                            className={styles.removeBtn}
                            onClick={() => removeFromCart(item.id)}
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>

            <div className={styles.summary}>
                <div className={`${styles.summaryRow} ${styles.total}`}>
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                </div>

                <button className={styles.checkoutBtn} onClick={handleCheckout}>
                    Proceed to Checkout
                </button>
            </div>
        </div>
    );
}
