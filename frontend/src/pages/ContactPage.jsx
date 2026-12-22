import { useState } from "react";
import { useStore } from "../context/StoreContext";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function ContactPage() {
  const { addMessage } = useStore();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    await addMessage(form);
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  const faqs = [
    {
      q: "How long does shipping take?",
      a: "Standard shipping is free and usually arrives within 3 to 5 business days.",
    },
    {
      q: "Can I return an item?",
      a: "Yes! You can return any unused item within 30 days of delivery.",
    },
    {
      q: "How can I track my order?",
      a: "Once your order ships, you receive a confirmation email with a tracking link.",
    },
  ];

  return (
    <div className="fade-in max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card padding="p-6 md:p-8">
        <h1 className="text-2xl font-bold text-slate-900">Contact Us</h1>
        <p className="mt-1 text-sm text-slate-500">
          Have a question about an order or product? Send us a message.
        </p>

        {submitted ? (
          <div className="mt-6 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-4 space-y-2">
            <p className="font-semibold">Message sent!</p>
            <p className="text-sm">
              Thanks for reaching out. Our support team will reply soon.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-sm font-medium text-emerald-700 underline cursor-pointer"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input
              label="Name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
            />
            <Input
              label="Email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
            <Input
              label="Message"
              as="textarea"
              rows="4"
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="How can we help?"
            />
            <Button type="submit" fullWidth>
              Send Message
            </Button>
          </form>
        )}
      </Card>

      <div className="space-y-6">
        <Card className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">Store Information</h2>
          <p className="text-sm text-slate-600">Email: support@simpleshop.local</p>
          <p className="text-sm text-slate-600">Hours: Mon–Fri, 9:00 AM – 6:00 PM</p>
          <p className="text-sm text-slate-600">Location: Online Storefront</p>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="border-b border-slate-100 pb-3 last:border-none last:pb-0"
              >
                <h3 className="text-sm font-semibold text-slate-900">{faq.q}</h3>
                <p className="mt-1 text-sm text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
