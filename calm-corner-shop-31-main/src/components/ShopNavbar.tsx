import { ShoppingBag, Leaf } from "lucide-react";
import { useCart } from "@/lib/cart";

const ShopNavbar = () => {
  const { totalItems, setIsOpen } = useCart();

  return (
    <nav className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <a href="/" className="flex items-center gap-2 group">
          <Leaf className="h-6 w-6 text-primary transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-serif text-xl text-foreground tracking-tight">Belső Béke</span>
        </a>

        <button
          onClick={() => setIsOpen(true)}
          className="relative flex items-center gap-2 rounded-lg bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition-all duration-200 hover:shadow-md active:scale-[0.97]"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Kosár</span>
          {totalItems > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-cart-indicator text-[11px] font-semibold text-accent-foreground animate-fade-in">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default ShopNavbar;
