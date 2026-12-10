import { useState } from 'react';
import { Link } from 'react-router-dom';
import CheckoutHeader from '../layouts/CheckoutHeader';
import Toast from '../components/common/Toast';
import { useCart } from '../contexts/CartContext';
import { useStoreUI } from '../contexts/StoreUIContext';

const DELIVERY_SLOTS = [
  {
    id: 'morning',
    time: '7:00 AM – 9:00 AM',
    day: 'Tomorrow Morning',
    badge: 'Fresh Pick',
  },
  {
    id: 'midday',
    time: '12:00 PM – 2:00 PM',
    day: 'Tomorrow Mid-Day',
    badge: null,
  },
  {
    id: 'evening',
    time: '5:00 PM – 7:00 PM',
    day: 'Today Evening',
    badge: null,
  },
];

const QUICK_NOTES = [
  { chip: 'Leave at gate', text: 'Leave at security gate' },
  { chip: "Don't ring bell", text: 'Do not ring doorbell' },
  { chip: 'Call on arrival', text: 'Call on arrival' },
];

export default function CheckoutPage() {
  const { items, itemCount, subtotal, deliveryFee, totalPayable, clearCart } = useCart();
  const { hasConfiguredLocations, currentLocation, showToast } = useStoreUI();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    addressLine: '',
    locality: hasConfiguredLocations ? currentLocation : '',
    landmark: '',
    slot: 'morning',
    deliveryNote: '',
    paymentMethod: 'upi',
    upiId: '',
  });

  const [errors, setErrors] = useState({});
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleAppendNote = (noteText) => {
    setFormData((prev) => {
      const existing = prev.deliveryNote.trim();
      if (existing.toLowerCase().includes(noteText.toLowerCase())) {
        return prev;
      }
      return {
        ...prev,
        deliveryNote: existing ? `${existing}, ${noteText}` : noteText,
      };
    });
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = formData.phone.replace(/\D/g, '');
    const normalizedTenDigits =
      digitsOnly.length === 12 && digitsOnly.startsWith('91')
        ? digitsOnly.slice(2)
        : digitsOnly;
    if (!/^[6-9]\d{9}$/.test(normalizedTenDigits)) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (!formData.addressLine.trim() || formData.addressLine.trim().length < 5) {
      nextErrors.addressLine = 'Please enter your house/flat number, building, and street.';
    }

    if (!formData.locality.trim() || formData.locality.trim().length < 3) {
      nextErrors.locality = 'Please enter your locality and 6-digit PIN code.';
    }

    if (formData.paymentMethod === 'upi') {
      const upi = formData.upiId.trim();
      if (!upi || !/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/.test(upi)) {
        nextErrors.upiId = 'Please enter a valid UPI ID (e.g. name@okaxis).';
      }
    }

    return nextErrors;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (items.length === 0) {
      showToast('Your basket is empty. Add fresh vegetables before checking out.');
      return;
    }

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('Please fix the highlighted checkout details');
      return;
    }

    setErrors({});
    clearCart();
    setOrderConfirmed(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <CheckoutHeader />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-gutter-md lg:px-page-margin py-gutter-xl">
        {/* Page Title & Step Progress */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Complete Your Order
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Fresh morning vegetables delivered directly from local farms
            </p>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-body text-label-md">
              1. Address
            </span>
            <span className="text-light-outline-variant" aria-hidden="true">
              →
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-md">
              2. Slot
            </span>
            <span className="text-light-outline-variant" aria-hidden="true">
              →
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-md">
              3. Payment
            </span>
          </div>
        </div>

        <form
          id="checkout-form"
          noValidate
          onSubmit={handlePlaceOrder}
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
        >
          {/* Left Column: Step-by-Step Checkout Details */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            {/* Step 1: Customer Contact & Delivery Address */}
            <section className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center font-body text-label-md">
                  1
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Contact &amp; Delivery Address
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="cust-name"
                    className="font-body text-label-md text-light-on-surface"
                  >
                    Full Name
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    placeholder="e.g. Ananya Deshmukh"
                    className={`rounded-md bg-light-surface-container-low border px-3 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary ${
                      errors.fullName ? 'border-light-error' : 'border-light-outline-variant'
                    }`}
                  />
                  {errors.fullName ? (
                    <span className="font-body text-body-sm text-light-error">
                      {errors.fullName}
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="cust-phone"
                    className="font-body text-label-md text-light-on-surface"
                  >
                    Mobile Number (for delivery updates)
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className={`rounded-md bg-light-surface-container-low border px-3 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary ${
                      errors.phone ? 'border-light-error' : 'border-light-outline-variant'
                    }`}
                  />
                  {errors.phone ? (
                    <span className="font-body text-body-sm text-light-error">
                      {errors.phone}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="addr-line"
                  className="font-body text-label-md text-light-on-surface"
                >
                  House / Flat No., Building &amp; Street
                </label>
                <input
                  id="addr-line"
                  type="text"
                  required
                  value={formData.addressLine}
                  onChange={(e) => handleFieldChange('addressLine', e.target.value)}
                  placeholder="Flat / House No., Apartment, Street"
                  className={`rounded-md bg-light-surface-container-low border px-3 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary ${
                    errors.addressLine ? 'border-light-error' : 'border-light-outline-variant'
                  }`}
                />
                {errors.addressLine ? (
                  <span className="font-body text-body-sm text-light-error">
                    {errors.addressLine}
                  </span>
                ) : null}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="addr-locality"
                    className="font-body text-label-md text-light-on-surface"
                  >
                    Locality &amp; PIN Code
                  </label>
                  <input
                    id="addr-locality"
                    type="text"
                    required
                    value={formData.locality}
                    onChange={(e) => handleFieldChange('locality', e.target.value)}
                    placeholder="Locality, City, PIN"
                    className={`rounded-md bg-light-surface-container-low border px-3 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary ${
                      errors.locality ? 'border-light-error' : 'border-light-outline-variant'
                    }`}
                  />
                  {errors.locality ? (
                    <span className="font-body text-body-sm text-light-error">
                      {errors.locality}
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="addr-landmark"
                    className="font-body text-label-md text-light-on-surface"
                  >
                    Nearby Landmark
                  </label>
                  <input
                    id="addr-landmark"
                    type="text"
                    value={formData.landmark}
                    onChange={(e) => handleFieldChange('landmark', e.target.value)}
                    placeholder="e.g. Opposite Park / Metro Gate"
                    className="rounded-md bg-light-surface-container-low border border-light-outline-variant px-3 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary"
                  />
                </div>
              </div>
            </section>

            {/* Step 2: Delivery Slot & Instructions */}
            <section className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center font-body text-label-md">
                  2
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Delivery Slot &amp; Instructions
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                {DELIVERY_SLOTS.map((slot) => {
                  const isSelected = formData.slot === slot.id;
                  return (
                    <label
                      key={slot.id}
                      className={
                        isSelected
                          ? 'cursor-pointer rounded-md border-2 border-light-primary bg-light-secondary-container p-3 flex flex-col gap-1'
                          : 'cursor-pointer rounded-md border border-light-outline-variant bg-light-surface-container-low p-3 flex flex-col gap-1 hover:border-light-primary'
                      }
                    >
                      <div className="flex items-center justify-between">
                        <input
                          type="radio"
                          name="slot"
                          value={slot.id}
                          checked={isSelected}
                          onChange={() => handleFieldChange('slot', slot.id)}
                          className="text-light-primary focus:ring-light-primary"
                        />
                        {slot.badge ? (
                          <span className="px-2 py-0.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-sm">
                            {slot.badge}
                          </span>
                        ) : null}
                      </div>
                      <span className="font-title text-title-md text-light-on-surface">
                        {slot.time}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {slot.day}
                      </span>
                    </label>
                  );
                })}
              </div>

              <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
                <label
                  htmlFor="delivery-note"
                  className="font-body text-label-md text-light-on-surface"
                >
                  Delivery Instructions (Optional)
                </label>
                <div className="flex flex-wrap gap-gutter-xs">
                  {QUICK_NOTES.map((item) => (
                    <button
                      key={item.chip}
                      type="button"
                      onClick={() => handleAppendNote(item.text)}
                      className="px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-body text-label-md text-light-on-surface hover:border-light-primary"
                    >
                      {item.chip}
                    </button>
                  ))}
                </div>
                <input
                  id="delivery-note"
                  type="text"
                  value={formData.deliveryNote}
                  onChange={(e) => handleFieldChange('deliveryNote', e.target.value)}
                  placeholder="Add any helpful delivery instructions..."
                  className="rounded-md bg-light-surface-container-low border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary"
                />
              </div>
            </section>

            {/* Step 3: Payment Options */}
            <section className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center font-body text-label-md">
                  3
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Payment Method
                </h2>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                {/* UPI */}
                <label
                  className={
                    formData.paymentMethod === 'upi'
                      ? 'rounded-md border-2 border-light-primary bg-light-secondary-container p-gutter-md flex flex-col gap-gutter-sm cursor-pointer'
                      : 'rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-sm cursor-pointer hover:border-light-primary'
                  }
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-gutter-sm">
                      <input
                        type="radio"
                        name="payment"
                        value="upi"
                        checked={formData.paymentMethod === 'upi'}
                        onChange={() => handleFieldChange('paymentMethod', 'upi')}
                        className="text-light-primary focus:ring-light-primary"
                      />
                      <span
                        className="material-symbols-outlined text-[22px] text-light-primary"
                        aria-hidden="true"
                      >
                        qr_code_2
                      </span>
                      <span className="font-title text-title-md text-light-on-surface">
                        UPI (Google Pay, PhonePe, Paytm, BHIM)
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-sm">
                      Instant
                    </span>
                  </div>

                  {formData.paymentMethod === 'upi' ? (
                    <div className="pl-7 flex flex-col gap-1">
                      <input
                        type="text"
                        value={formData.upiId}
                        onChange={(e) => handleFieldChange('upiId', e.target.value)}
                        aria-label="UPI ID"
                        placeholder="Enter your UPI ID (e.g. name@okaxis)"
                        className={`w-full rounded-md bg-light-surface-container-lowest border px-3 py-2 font-mono text-mono-sm text-light-on-surface focus:border-light-primary focus:ring-light-primary ${
                          errors.upiId ? 'border-light-error' : 'border-light-outline-variant'
                        }`}
                      />
                      {errors.upiId ? (
                        <span className="font-body text-body-sm text-light-error">
                          {errors.upiId}
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                </label>

                {/* Cash on Delivery */}
                <label
                  className={
                    formData.paymentMethod === 'cod'
                      ? 'rounded-md border-2 border-light-primary bg-light-secondary-container p-gutter-md flex items-center justify-between cursor-pointer'
                      : 'rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex items-center justify-between cursor-pointer hover:border-light-primary'
                  }
                >
                  <div className="flex items-center gap-gutter-sm">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={() => handleFieldChange('paymentMethod', 'cod')}
                      className="text-light-primary focus:ring-light-primary"
                    />
                    <span
                      className="material-symbols-outlined text-[22px] text-light-primary"
                      aria-hidden="true"
                    >
                      payments
                    </span>
                    <div>
                      <p className="font-title text-title-md text-light-on-surface">
                        Cash on Delivery / Pay on Doorstep UPI
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Pay via cash or scan QR when your order arrives
                      </p>
                    </div>
                  </div>
                </label>

                {/* Card */}
                <label
                  className={
                    formData.paymentMethod === 'card'
                      ? 'rounded-md border-2 border-light-primary bg-light-secondary-container p-gutter-md flex items-center justify-between cursor-pointer'
                      : 'rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex items-center justify-between cursor-pointer hover:border-light-primary'
                  }
                >
                  <div className="flex items-center gap-gutter-sm">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={() => handleFieldChange('paymentMethod', 'card')}
                      className="text-light-primary focus:ring-light-primary"
                    />
                    <span
                      className="material-symbols-outlined text-[22px] text-light-primary"
                      aria-hidden="true"
                    >
                      credit_card
                    </span>
                    <div>
                      <p className="font-title text-title-md text-light-on-surface">
                        Credit or Debit Card
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Visa, Mastercard, RuPay
                      </p>
                    </div>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Right Column: Order Summary & Final Payable */}
          <aside className="lg:col-span-5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md lg:sticky lg:top-6">
            <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Order Summary
              </h2>
              <span className="font-body text-label-md text-light-on-surface-variant">
                {itemCount} {itemCount === 1 ? 'item' : 'items'}
              </span>
            </div>

            {items.length === 0 ? (
              <div className="py-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Your basket is currently empty.
                </p>
                <Link
                  to="/shop"
                  className="px-gutter-md py-2 rounded-md bg-light-secondary-container text-light-on-secondary-container font-body text-label-lg"
                >
                  Browse Vegetables
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-gutter-sm">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.unit}`}
                    className="flex items-center justify-between gap-gutter-sm"
                  >
                    <div className="flex items-center gap-gutter-sm">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-md object-cover bg-light-surface-container-low shrink-0"
                      />
                      <div>
                        <p className="font-title text-title-md text-light-on-surface">
                          {item.name}
                        </p>
                        <p className="font-mono text-mono-sm text-light-on-surface-variant">
                          {item.unit} × {item.qty}
                        </p>
                      </div>
                    </div>
                    <span className="font-title text-title-md text-light-on-surface tabular-nums">
                      ₹{item.price * item.qty}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Breakdown */}
            <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Item Subtotal
                </span>
                <span className="font-body text-body-md text-light-on-surface tabular-nums">
                  ₹{subtotal}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Delivery Fee (orders under ₹299)
                </span>
                <span
                  className={`font-body text-body-md tabular-nums ${
                    deliveryFee === 0 ? 'text-success' : 'text-light-on-surface'
                  }`}
                >
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-success">
                  Freshness Packaging
                </span>
                <span className="font-body text-body-md text-success">FREE</span>
              </div>
            </div>

            {/* Final Payable Amount */}
            <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
              <div>
                <p className="font-title text-title-md text-light-on-surface">
                  Total Payable
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Inclusive of all taxes
                </p>
              </div>
              <span className="font-headline text-headline-lg text-light-primary tabular-nums">
                ₹{totalPayable}
              </span>
            </div>

            <button
              type="submit"
              disabled={items.length === 0}
              className="w-full py-3.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change flex items-center justify-center gap-gutter-sm disabled:bg-light-surface-container-highest disabled:text-light-on-surface-variant disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                check_circle
              </span>
              <span>Place Order · ₹{totalPayable}</span>
            </button>

            <p className="font-body text-body-sm text-light-on-surface-variant text-center">
              100% freshness guarantee · Instant replacement if you&apos;re not
              satisfied
            </p>
          </aside>
        </form>
      </main>

      {/* Order Confirmation Modal */}
      {orderConfirmed ? (
        <div
          id="order-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-modal-title"
        >
          <div
            className="fixed inset-0 bg-light-on-surface/50"
            onClick={() => setOrderConfirmed(false)}
          />
          <div className="relative z-10 max-w-md w-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
            <div className="w-16 h-16 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[36px]">
                check_circle
              </span>
            </div>
            <h2
              id="order-modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Order Confirmed!
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Your fresh vegetables are scheduled for your selected delivery slot.
              Order ID:{' '}
              <span className="font-mono text-mono-sm text-light-primary">
                #MV-8492
              </span>
            </p>
            <Link
              to="/"
              className="w-full py-3 rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container"
            >
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>
      ) : null}

      <Toast />
    </div>
  );
}
