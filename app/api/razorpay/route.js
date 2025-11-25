import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import prisma from "@/lib/prisma";

export async function POST(request) {
  try {
    const { items } = await request.json();

    // 1. Calculate total amount
    let totalAmount = 0;
    items.forEach(item => {
      totalAmount += item.price * item.quantity;
    });

    // 2. Create Order in MongoDB
    const order = await prisma.order.create({
  data: {
    amount: totalAmount,
    status: "pending",
    items: items.map(item => ({
      productId: String(item.id),  // FIX: Convert to string
      quantity: item.quantity,
      price: item.price,
      title: item.title,
    })),
  },
});



    // 3. Create Razorpay Order
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const options = {
      amount: totalAmount * 100, // paise me convert
      currency: "INR",
      receipt: `order_${order.id}`,
      notes: {
        orderId: order.id,
      },
    };

    const razorpayOrder = await razorpay.orders.create(options);

    // 4. Return order details to frontend
    return NextResponse.json({
      id: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      orderId: order.id, // MongoDB order link
    });

  } catch (error) {
    console.error("Checkout Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
