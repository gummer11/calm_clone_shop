import { Plus } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(product);
    toast.success(`${product.name} hozzáadva a kosárhoz`);
  };

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-xl border border-border/50 bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-foreground/5 hover:-translate-y-1 animate-fade-up"
      style={{ animationDelay: `${80 + index * 70}ms` }}
    >
      {/* Product image */}
      <div className="relative h-52 overflow-hidden bg-secondary/50">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-lg leading-snug text-card-foreground">{product.name}</h3>
          <span className="shrink-0 rounded-full bg-badge px-2.5 py-0.5 text-xs font-medium text-badge-foreground">
            {product.category}
          </span>
        </div>

        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

        <div className="flex items-center justify-between pt-2">
          <span className="text-lg font-semibold tabular-nums text-foreground">
            {product.price.toLocaleString("hu-HU")} Ft
          </span>
          <button
            onClick={handleAdd}
            className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.95]"
          >
            <Plus className="h-3.5 w-3.5" />
            Kosárba
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
