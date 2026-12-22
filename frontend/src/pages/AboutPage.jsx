import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function AboutPage() {
  const highlights = [
    {
      title: "Curated Quality",
      desc: "Every product is selected for everyday durability, clean design, and practical value.",
    },
    {
      title: "Fast & Free Shipping",
      desc: "Orders ship within 24 hours with free standard delivery on every order.",
    },
    {
      title: "30-Day Easy Returns",
      desc: "Not satisfied? Return any unused item within 30 days for a full refund.",
    },
  ];

  return (
    <div className="fade-in space-y-10 max-w-4xl mx-auto">
      <Card padding="p-8" className="space-y-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
          About SimpleShop
        </span>
        <h1 className="text-3xl font-bold text-slate-900">
          Everyday Essentials, Built Simply
        </h1>
        <p className="text-slate-600 leading-relaxed">
          SimpleShop started with one goal: make online shopping clean, fast,
          and distraction-free. Whether you are looking for daily tech,
          accessories, or home essentials, we focus on reliable products at fair
          prices.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Button to="/shop">Explore Products</Button>
          <Button to="/contact" variant="outline">
            Contact Us
          </Button>
        </div>
      </Card>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {highlights.map((item) => (
          <Card key={item.title}>
            <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {item.desc}
            </p>
          </Card>
        ))}
      </section>

      <section className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6 space-y-2">
        <h2 className="text-lg font-bold text-indigo-900">
          How This React Project Is Built
        </h2>
        <p className="text-sm text-indigo-800 leading-relaxed">
          This site is organized into modular folders under{" "}
          <code className="font-mono bg-white px-1.5 py-0.5 rounded">src/</code>:
          <strong> data</strong>, <strong>context</strong>,{" "}
          <strong>components</strong> (including reusable <strong>ui/</strong>{" "}
          &amp; <strong>admin/</strong>), <strong>layouts</strong>,{" "}
          <strong>routes</strong>, and <strong>pages</strong>.
        </p>
      </section>
    </div>
  );
}
