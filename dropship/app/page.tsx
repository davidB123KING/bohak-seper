"use client";

export default function Home() {
  const productName = "Anti-aging Krema";
  const price = 35.99;
  const originalPrice = 49.99;
  const currency = "€";

  const handlePayPal = () => {
    window.open("https://www.paypal.com/cgi-bin/webscr?business=TU_PAYPAL_EMAIL&item_name=" + encodeURIComponent(productName) + "&amount=" + price + "&currency_code=EUR&cmd=_xclick", "_blank");
  };

  const handleCard = () => {
    alert("Plačilo s kartico - Integriraj Stripe ali drugo rešitev");
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 to-yellow-50">
      {/* Navigation */}
      <header className="bg-gradient-to-r from-amber-100 to-yellow-50 border-b border-amber-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <h1 className="text-xl font-semibold text-amber-900">Beauty Care</h1>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Product Image */}
          <div className="flex justify-center">
            <img
              src="/product.jpg"
              alt={productName}
              className="w-full max-w-md rounded-lg shadow-lg"
            />
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-amber-900 mb-2">
                {productName}
              </h2>
              <p className="text-amber-700 text-lg">Premium anti-aging skincare solution</p>
            </div>

            {/* Price Section */}
            <div className="border-t-2 border-b-2 border-amber-200 py-6 bg-yellow-50 px-6 rounded-lg">
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-4xl font-bold text-amber-900">{price}{currency}</span>
                <span className="text-lg text-amber-600 line-through">{originalPrice}€</span>
                <span className="text-sm font-semibold text-red-600">Save 28%</span>
              </div>
              <p className="text-sm text-amber-800">Free shipping on all orders</p>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-amber-900 mb-4">Key Benefits</h3>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <span className="text-amber-600 font-bold">•</span>
                    <span className="text-amber-900">Reduces fine lines and wrinkles with advanced formulation</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-600 font-bold">•</span>
                    <span className="text-amber-900">Firms and lifts skin for a more youthful appearance</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-600 font-bold">•</span>
                    <span className="text-amber-900">Deep hydration that lasts 24 hours</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-600 font-bold">•</span>
                    <span className="text-amber-900">Visibly smooths and refines skin texture</span>
                  </li>
                </ul>
              </div>

              <div className="bg-yellow-100 border-l-4 border-amber-600 p-6 rounded-lg">
                <h3 className="font-semibold text-amber-900 mb-3">Active Ingredients</h3>
                <p className="text-amber-900 text-sm leading-relaxed">
                  Premium formula containing bee venom for improved elasticity, honey and retinol for skin renewal, natural plant extracts for antioxidant protection, and vitamin C for brightening and firming benefits.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
              <button
                onClick={handlePayPal}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md"
              >
                Pay with PayPal
              </button>
              <button
                onClick={handleCard}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md"
              >
                Pay with Credit Card
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
              <p className="text-sm text-amber-900 mb-3 font-semibold">Why buy with confidence</p>
              <div className="space-y-2 text-sm text-amber-800">
                <p>Secure payment processing</p>
                <p>30-day money-back guarantee</p>
                <p>Fast and reliable shipping</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gradient-to-r from-amber-100 to-yellow-100 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-amber-900 mb-12 text-center">Why Choose This Cream</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg border-2 border-amber-200 shadow-md">
              <h3 className="text-lg font-semibold text-amber-900 mb-3">Dermatologist Tested</h3>
              <p className="text-amber-800">Formulated by leading dermatologists with years of research and development</p>
            </div>
            <div className="bg-white p-8 rounded-lg border-2 border-amber-200 shadow-md">
              <h3 className="text-lg font-semibold text-amber-900 mb-3">Natural Ingredients</h3>
              <p className="text-amber-800">Premium quality ingredients sourced from trusted suppliers worldwide</p>
            </div>
            <div className="bg-white p-8 rounded-lg border-2 border-amber-200 shadow-md">
              <h3 className="text-lg font-semibold text-amber-900 mb-3">Proven Results</h3>
              <p className="text-amber-800">Customers report visible improvements within 2-3 weeks of regular use</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-yellow-50 to-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-amber-900 mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "When will I see results?", a: "Most customers notice visible improvements within 2-3 weeks of consistent daily use. Maximum results are typically achieved after 8-12 weeks." },
              { q: "Is this suitable for all skin types?", a: "Yes, this formula is designed for all skin types including sensitive skin. However, if you have specific skin concerns, please consult with a dermatologist." },
              { q: "How should I apply the cream?", a: "Apply a small amount to clean facial skin, morning and evening. Gently massage until fully absorbed. Use once daily if you have sensitive skin." },
              { q: "Does it have any side effects?", a: "This is a natural formula with no known adverse effects for most users. Some may experience initial mild redness which typically subsides within a few days." },
            ].map((faq, idx) => (
              <details key={idx} className="group bg-white rounded-lg border-2 border-amber-200 p-6 hover:shadow-md transition">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-amber-900">
                  {faq.q}
                  <span className="ml-4 text-amber-600 group-open:rotate-180 transition">▼</span>
                </summary>
                <p className="mt-4 text-amber-800">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 text-amber-100 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center text-sm">
          <p>© 2026 Beauty Care. All rights reserved. | Terms of Service | Privacy Policy</p>
        </div>
      </footer>
    </main>
  );
}
