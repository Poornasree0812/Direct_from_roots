import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, CreditCard, ArrowLeft, PackageCheck, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';
import axios from 'axios';

/**
 * Cart Page.
 * Visualizes the basket and handles checkout with simulated payment.
 */
export function CartPage() {
  const { items, removeFromCart, totalAmount, clearCart } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleCheckout = async () => {
    setCheckingOut(true);
    try {
      // 1. Create Order on Backend
      const orderRes = await axios.post('/api/payments/create-order', {
        amount: totalAmount
      });
      const order = orderRes.data;

      // 2. Configure Razorpay Options
      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Direct Roots",
        description: "Fresh Produce Order",
        order_id: order.id,
        handler: async (response: any) => {
          // 3. Verify Payment on Backend
          try {
            setCheckingOut(true);
            const verifyRes = await axios.post('/api/payments/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });

            if (verifyRes.data.success) {
              // 4. Create Final Order Record
              await axios.post('/api/orders', {
                items,
                totalAmount,
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id
              });
              
              setSuccess(true);
              clearCart();
            }
          } catch (err) {
            alert('Payment verification failed.');
          } finally {
            setCheckingOut(false);
          }
        },
        prefill: {
          name: "User Name",
          email: "user@example.com"
        },
        theme: {
          color: "#059669" // emerald-600
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err) {
      alert('Initialization failed. Please try again.');
    } finally {
      setCheckingOut(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-6">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
          <PackageCheck className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900">Order Placed!</h1>
        <p className="text-xl text-gray-600">Your order has been sent to the farmers. They will deliver it directly to your address.</p>
        <Button size="lg" onClick={() => navigate('/marketplace')}>Back to Marketplace</Button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-500 mb-6">Your basket is empty</h2>
        <Button size="lg" onClick={() => navigate('/marketplace')}>Go Shopping</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="flex items-center space-x-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-3xl font-bold">Your Fresh Basket</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.id} className="bg-white p-6 rounded-2xl border shadow-sm flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-gray-900 capitalize">{item.name}</h3>
                <p className="text-gray-500 font-medium">Sold by {item.farmer} • {item.quantity} {item.unit}</p>
                <div className="text-xs text-blue-600 font-semibold bg-blue-50 px-2 py-0.5 rounded-md w-fit">
                   + ₹{(item.supportFee * item.quantity).toFixed(2)} Support Fee
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <p className="text-xl font-black">₹{((item.price + item.supportFee) * item.quantity).toFixed(2)}</p>
                <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 p-2">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-3xl border-2 border-emerald-100 shadow-lg h-fit sticky top-24 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 border-b pb-4">Bill Summary</h2>
          <div className="space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Items Total</span>
              <span>₹{items.reduce((s, i) => s + (i.price * i.quantity), 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-blue-600 font-medium">
              <span>Farmer Support Fund</span>
              <span>₹{items.reduce((s, i) => s + (i.supportFee * i.quantity), 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery</span>
              <span className="text-emerald-600 font-bold uppercase text-sm">Free</span>
            </div>
          </div>
          <div className="border-t pt-4 flex justify-between items-center bg-emerald-50 -mx-8 px-8 py-4">
            <span className="text-xl font-bold">Total Amount</span>
            <span className="text-3xl font-black text-emerald-700 tracking-tighter">₹{totalAmount.toFixed(2)}</span>
          </div>
          
          <Button className="w-full" size="xl" onClick={handleCheckout} disabled={checkingOut}>
            <CreditCard className="w-6 h-6 mr-3" />
            {checkingOut ? 'Opening Gateway...' : 'Secure Checkout'}
          </Button>

          <div className="flex items-start gap-3 bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
             <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
             <div className="space-y-0.5">
                <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest">Nurture Trust Guarantee</p>
                <p className="text-[10px] text-emerald-700 leading-tight">Your payment is held until the farmer confirms harvest quality and delivery.</p>
             </div>
          </div>

          <p className="text-xs text-center text-gray-400">By paying, you directly support the livelihoods of our farmers.</p>
        </div>
      </div>
    </div>
  );
}
