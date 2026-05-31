import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, currency = "INR" } = body;

    if (!amount || isNaN(amount)) {
      return NextResponse.json(
        { error: "Invalid amount provided." },
        { status: 400 }
      );
    }

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    // Check if API keys are provided
    if (keyId && keySecret) {
      const razorpayInstance = new Razorpay({
        key_id: keyId,
        key_secret: keySecret,
      });

      // Amount in Razorpay is in subunits (e.g., paise for INR, cents for USD)
      const options = {
        amount: Math.round(amount * 100), 
        currency: currency,
        receipt: `receipt_rs_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      };

      const order = await razorpayInstance.orders.create(options);

      return NextResponse.json({
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt,
        status: order.status,
        isMock: false,
      });
    } else {
      // Mock Fallback mode (no credentials provided)
      // Generates a mock order object that mimics Razorpay API response
      const mockOrder = {
        id: `order_mock_${Math.random().toString(36).substring(2, 12).toUpperCase()}`,
        amount: Math.round(amount * 100),
        currency: currency,
        receipt: `receipt_rs_mock_${Date.now()}`,
        status: "created",
        isMock: true,
      };

      // Simulated network latency
      await new Promise((resolve) => setTimeout(resolve, 800));

      return NextResponse.json(mockOrder);
    }
  } catch (error: any) {
    console.error("Razorpay order creation error:", error);
    return NextResponse.json(
      { error: error?.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
