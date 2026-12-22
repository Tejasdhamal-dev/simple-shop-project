const PAYMENT_METHODS = [
  { id: "UPI", label: "UPI (GPay / PhonePe / Paytm)", icon: "📱" },
  { id: "Card", label: "Credit / Debit Card", icon: "💳" },
  { id: "Net Banking", label: "Net Banking", icon: "🏦" },
  { id: "Cash on Delivery", label: "Cash on Delivery", icon: "💵" },
];

const BANKS = [
  "State Bank of India (SBI)",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Kotak Mahindra Bank",
];

export default function PaymentOptions({
  paymentMethod,
  setPaymentMethod,
  paymentData,
  setPaymentData,
}) {
  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  return (
    <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
        Payment Method
      </h3>

      {/* Payment Method Selector */}
      <div className="grid grid-cols-1 gap-2">
        {PAYMENT_METHODS.map((method) => {
          const active = paymentMethod === method.id;
          return (
            <label
              key={method.id}
              className={`flex items-center gap-3 p-2.5 rounded-xl border text-sm cursor-pointer transition ${
                active
                  ? "border-teal-600 bg-teal-50/70 dark:bg-teal-950/40 text-slate-900 dark:text-white font-semibold"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method.id}
                checked={active}
                onChange={() => setPaymentMethod(method.id)}
                className="accent-teal-600"
              />
              <span>{method.icon}</span>
              <span>{method.label}</span>
            </label>
          );
        })}
      </div>

      {/* UPI Fields */}
      {paymentMethod === "UPI" && (
        <div className="fade-in p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-2.5">
          <div className="flex gap-2">
            {["GPay", "PhonePe", "Paytm"].map((app) => (
              <button
                key={app}
                type="button"
                onClick={() =>
                  setPaymentData({
                    ...paymentData,
                    upiApp: app,
                    upiId: paymentData.upiId || `user@${app.toLowerCase()}`,
                  })
                }
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                  paymentData.upiApp === app
                    ? "bg-slate-900 text-white border-slate-900 dark:bg-teal-600 dark:border-teal-600"
                    : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700"
                }`}
              >
                {app}
              </button>
            ))}
          </div>
          <input
            type="text"
            required
            placeholder="Enter UPI ID (e.g. name@okaxis)"
            value={paymentData.upiId}
            onChange={(e) =>
              setPaymentData({ ...paymentData, upiId: e.target.value })
            }
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-900"
          />
        </div>
      )}

      {/* Card Fields */}
      {paymentMethod === "Card" && (
        <div className="fade-in p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-2.5">
          <input
            type="text"
            required
            placeholder="Card Number (16 digits)"
            value={paymentData.cardNumber}
            onChange={(e) =>
              setPaymentData({
                ...paymentData,
                cardNumber: formatCardNumber(e.target.value),
              })
            }
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-900 font-mono"
          />
          <input
            type="text"
            required
            placeholder="Name on Card"
            value={paymentData.cardName}
            onChange={(e) =>
              setPaymentData({ ...paymentData, cardName: e.target.value })
            }
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-900"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              required
              placeholder="MM/YY"
              value={paymentData.cardExpiry}
              onChange={(e) =>
                setPaymentData({
                  ...paymentData,
                  cardExpiry: formatExpiry(e.target.value),
                })
              }
              className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-900"
            />
            <input
              type="password"
              required
              maxLength={4}
              placeholder="CVV"
              value={paymentData.cardCvv}
              onChange={(e) =>
                setPaymentData({
                  ...paymentData,
                  cardCvv: e.target.value.replace(/\D/g, ""),
                })
              }
              className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-900"
            />
          </div>
        </div>
      )}

      {/* Net Banking Fields */}
      {paymentMethod === "Net Banking" && (
        <div className="fade-in p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-2">
          <select
            value={paymentData.bank}
            onChange={(e) =>
              setPaymentData({ ...paymentData, bank: e.target.value })
            }
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-900"
          >
            {BANKS.map((bank) => (
              <option key={bank} value={bank}>
                {bank}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* COD Note */}
      {paymentMethod === "Cash on Delivery" && (
        <p className="fade-in text-xs text-slate-500 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl">
          Pay via Cash or UPI at your doorstep when your order arrives.
        </p>
      )}
    </div>
  );
}
