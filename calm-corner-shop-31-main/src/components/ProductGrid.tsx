import { useState } from "react";
import { products, categories } from "@/lib/products";
import ProductCard from "./ProductCard";

const ProductGrid = () => {
  const [active, setActive] = useState<string>("Összes");

  const filtered = active === "Összes" ? products : products.filter((p) => p.category === active);

  return (
    <section id="termekek" className="py-20 lg:py-28">
      <div className="container">
        <div className="mb-12 text-center animate-fade-up">
          <h2 className="text-3xl tracking-tight text-foreground sm:text-4xl">Termékeink</h2>
          <p className="mx-auto mt-3 max-w-[50ch] text-muted-foreground">
            Minden termékünket gondosan válogattuk, hogy valódi nyugalmat hozzanak a mindennapjaidba.
          </p>
        </div>

        {/* Category filter */}
        <div className="mb-10 flex flex-wrap justify-center gap-2 animate-fade-up" style={{ animationDelay: "100ms" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-[0.96] ${
                active === cat
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-16 text-center text-muted-foreground animate-fade-in">
            <p className="text-4xl mb-3">🍃</p>
            <p>Ebben a kategóriában még nincsenek termékek.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
