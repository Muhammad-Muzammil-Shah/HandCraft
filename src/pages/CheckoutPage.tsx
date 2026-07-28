import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { formatPKR } from '../utils/format';
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Building,
  Smartphone,
  CheckCircle,
  ArrowRight,
  Store
} from 'lucide-react';

interface CheckoutPageProps {
  onNavigate: (view: string, param?: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigate }) => {
  const { cart, currentUser, getCartGroupedBySeller, placeOrder } = useMarketplace();

  // Contact & Address
  const defaultAddr = currentUser.addresses?.[0];
  const [fullName, setFullName] = useState(defaultAddr?.fullName || currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(defaultAddr?.phone || currentUser.phone || '');

  const [addressLine, setAddressLine] = useState(defaultAddr?.addressLine || 'House 42-B, Street 12, Phase 5 DHA');
  const [city, setCity] = useState(defaultAddr?.city || 'Lahore');
  const [province, setProvince] = useState(defaultAddr?.province || 'Punjab');
  const [postalCode, setPostalCode] = useState(defaultAddr?.postalCode || '54000');

  // Payment
  const [paymentMethod, setPaymentMethod] = useState<
    'COD' | 'Bank Transfer' | 'Easypaisa' | 'JazzCash' | 'Online Card'
  >('COD');
  const [paymentProofUrl, setPaymentProofUrl] = useState('');

  const groupedCart = getCartGroupedBySeller();

  let subtotal = 0;
  let totalShipping = 0;

  groupedCart.forEach((group) => {
    subtotal += group.subtotal;
    totalShipping += group.shippingFee;
  });

  const grandTotal = subtotal + totalShipping;

  const handlePlaceOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !addressLine || !city) return;

    const createdOrder = placeOrder({
      customerName: fullName,
      customerEmail: email,
      customerPhone: phone,
      addressLine,
      city,
      province,
      postalCode,
      paymentMethod,
      paymentProofUrl: paymentProofUrl || undefined
    });

    onNavigate('order-confirmation', createdOrder.id);
  };

  if (cart.length === 0) {
    onNavigate('cart');
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="border-b border-stone-200 pb-4">
        <h1 className="font-serif text-3xl font-bold text-stone-900">
          Secure Checkout
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          Complete your delivery details. Master order will split automatically into seller fulfillment orders.
        </p>
      </div>

      <form onSubmit={handlePlaceOrderSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Details */}
        <div className="lg:col-span-8 space-y-8">
          {/* Section 1: Customer Info */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
            <h3 className="font-serif font-bold text-stone-900 text-base border-b border-stone-100 pb-3">
              1. Customer Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-stone-800">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-stone-800">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 focus:outline-none"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="font-bold text-stone-800">Phone Number (For Delivery SMS & TCS Tracking)</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Delivery Address */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
            <h3 className="font-serif font-bold text-stone-900 text-base border-b border-stone-100 pb-3">
              2. Delivery Address (Pakistan)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1 sm:col-span-2">
                <label className="font-bold text-stone-800">Street Address / House No / Apartment</label>
                <input
                  type="text"
                  required
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-stone-800">City</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-stone-800">Province</label>
                <select
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 focus:outline-none"
                >
                  <option value="Punjab">Punjab</option>
                  <option value="Sindh">Sindh</option>
                  <option value="Khyber Pakhtunkhwa">Khyber Pakhtunkhwa (KP)</option>
                  <option value="Balochistan">Balochistan</option>
                  <option value="Islamabad Capital Territory">Islamabad (ICT)</option>
                  <option value="Gilgit-Baltistan">Gilgit-Baltistan</option>
                  <option value="Azad Jammu & Kashmir">Azad Kashmir</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Payment Method */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
            <h3 className="font-serif font-bold text-stone-900 text-base border-b border-stone-100 pb-3">
              3. Payment Method
            </h3>

            <div className="space-y-3 text-xs">
              {/* COD Option */}
              <label className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                paymentMethod === 'COD'
                  ? 'bg-amber-50/80 border-amber-800 ring-1 ring-amber-800/30'
                  : 'bg-stone-50 border-stone-200 hover:border-stone-300'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'COD'}
                  onChange={() => setPaymentMethod('COD')}
                  className="mt-1 text-amber-800"
                />
                <div>
                  <p className="font-bold text-stone-900 flex items-center gap-1.5">
                    <Truck size={16} className="text-amber-800" /> Cash on Delivery (COD)
                  </p>
                  <p className="text-stone-500 text-[11px] mt-0.5">
                    Pay with cash when courier delivers the jewelry package at your doorstep.
                  </p>
                </div>
              </label>

              {/* Bank Transfer */}
              <label className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                paymentMethod === 'Bank Transfer'
                  ? 'bg-amber-50/80 border-amber-800 ring-1 ring-amber-800/30'
                  : 'bg-stone-50 border-stone-200 hover:border-stone-300'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'Bank Transfer'}
                  onChange={() => setPaymentMethod('Bank Transfer')}
                  className="mt-1 text-amber-800"
                />
                <div className="flex-1 space-y-2">
                  <p className="font-bold text-stone-900 flex items-center gap-1.5">
                    <Building size={16} className="text-amber-800" /> Direct Bank Transfer (IBAN)
                  </p>
                  <p className="text-stone-500 text-[11px]">
                    Transfer funds directly to Zaveri Marketplace Escrow Account (Meezan Bank IBAN: PK36MEZN00018820192).
                  </p>
                  {paymentMethod === 'Bank Transfer' && (
                    <div className="pt-2 space-y-1">
                      <label className="font-bold text-stone-800 block text-[11px]">
                        Payment Screenshot / Receipt URL (Optional)
                      </label>
                      <input
                        type="url"
                        placeholder="https://..."
                        value={paymentProofUrl}
                        onChange={(e) => setPaymentProofUrl(e.target.value)}
                        className="w-full bg-white border border-stone-300 rounded-lg p-2 text-xs"
                      />
                    </div>
                  )}
                </div>
              </label>

              {/* Easypaisa */}
              <label className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                paymentMethod === 'Easypaisa'
                  ? 'bg-amber-50/80 border-amber-800 ring-1 ring-amber-800/30'
                  : 'bg-stone-50 border-stone-200 hover:border-stone-300'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'Easypaisa'}
                  onChange={() => setPaymentMethod('Easypaisa')}
                  className="mt-1 text-amber-800"
                />
                <div>
                  <p className="font-bold text-stone-900 flex items-center gap-1.5">
                    <Smartphone size={16} className="text-emerald-700" /> Easypaisa Mobile Wallet
                  </p>
                  <p className="text-stone-500 text-[11px] mt-0.5">
                    Transfer to Easypaisa Account: 0312-9876543 (Zaveri Artisan Marketplace).
                  </p>
                </div>
              </label>

              {/* JazzCash */}
              <label className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                paymentMethod === 'JazzCash'
                  ? 'bg-amber-50/80 border-amber-800 ring-1 ring-amber-800/30'
                  : 'bg-stone-50 border-stone-200 hover:border-stone-300'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'JazzCash'}
                  onChange={() => setPaymentMethod('JazzCash')}
                  className="mt-1 text-amber-800"
                />
                <div>
                  <p className="font-bold text-stone-900 flex items-center gap-1.5">
                    <Smartphone size={16} className="text-rose-700" /> JazzCash Mobile Wallet
                  </p>
                  <p className="text-stone-500 text-[11px] mt-0.5">
                    Transfer to JazzCash Account: 0300-1234567 (Zaveri Artisan Marketplace).
                  </p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Order Review & Multi-Seller Sub-Orders Breakdown */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-stone-200 p-6 space-y-6 sticky top-24">
          <h3 className="font-serif text-lg font-bold text-stone-900 border-b border-stone-200 pb-3">
            Fulfillment Breakdown
          </h3>

          <div className="space-y-4 max-h-72 overflow-y-auto text-xs">
            {groupedCart.map((group) => (
              <div key={group.sellerId} className="bg-stone-50 p-3 rounded-xl border border-stone-200 space-y-2">
                <div className="font-bold text-stone-900 flex items-center gap-1 text-[11px]">
                  <Store size={13} className="text-amber-800" />
                  <span>Fulfillment by {group.sellerShopName}</span>
                </div>
                <div className="space-y-1 divide-y divide-stone-200/60">
                  {group.items.map((item) => (
                    <div key={item.id} className="pt-1 flex justify-between text-stone-700">
                      <span className="truncate pr-2">{item.quantity}x {item.productTitle}</span>
                      <span className="font-bold text-stone-900 shrink-0">{formatPKR(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="text-[10px] text-stone-500 flex justify-between pt-1 border-t border-stone-200">
                  <span>Shipping:</span>
                  <span>{group.shippingFee === 0 ? 'FREE' : formatPKR(group.shippingFee)}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs text-stone-600 border-t border-stone-200 pt-4 font-medium">
            <div className="flex justify-between text-stone-900 font-bold text-base">
              <span>Grand Total:</span>
              <span className="font-sans text-xl text-amber-950">{formatPKR(grandTotal)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-amber-900 hover:bg-amber-950 text-white rounded-2xl font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 active:scale-95"
          >
            <CheckCircle size={18} />
            <span>Place Order Now</span>
          </button>
        </div>
      </form>
    </div>
  );
};
