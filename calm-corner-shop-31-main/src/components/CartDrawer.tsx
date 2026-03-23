import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";

const CartDrawer = () => {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPrice, clearCart } = useCart();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm animate-fade-in"
        onClick={() => setIsOpen(false)}
      />
      <aside className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-card shadow-2xl animate-slide-in-right">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h2 className="font-serif text-xl text-card-foreground">Kosár</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary active:scale-[0.95]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center text-muted-foreground">
              <ShoppingBag className="mb-4 h-12 w-12 opacity-30" />
              <p className="font-medium">A kosarad üres</p>
              <p className="mt-1 text-sm">Fedezd fel termékeinket és adj hozzá valamit!</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-4 rounded-lg bg-secondary/40 p-3">
                  <img src={item.image} alt={item.name} className="h-14 w-14 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium text-sm text-card-foreground">{item.name}</p>
                    <p className="text-sm tabular-nums text-muted-foreground">
                      {item.price.toLocaleString("hu-HU")} Ft
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="rounded p-1 text-muted-foreground transition-colors hover:bg-secondary active:scale-[0.9]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm tabular-nums font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="rounded p-1 text-muted-foreground transition-colors hover:bg-secondary active:scale-[0.9]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="rounded p-1 text-muted-foreground/60 transition-colors hover:text-destructive active:scale-[0.9]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Összesen</span>
              <span className="text-xl font-semibold tabular-nums text-card-foreground">
                {totalPrice.toLocaleString("hu-HU")} Ft
              </span>
            </div>
            <button className="w-full rounded-lg bg-primary py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-200 hover:shadow-xl active:scale-[0.98]">
              Megrendelés
            </button>
            <button
              onClick={clearCart}
              className="w-full text-center text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Kosár ürítése
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
