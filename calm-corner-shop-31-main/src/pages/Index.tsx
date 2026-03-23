import { CartProvider } from "@/lib/cart";
import ShopNavbar from "@/components/ShopNavbar";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import CartDrawer from "@/components/CartDrawer";
import ShopFooter from "@/components/ShopFooter";

const Index = () => {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <ShopNavbar />
        <Hero />
        <ProductGrid />
        <ShopFooter />
        <CartDrawer />
      </div>
    </CartProvider>
  );
};

export default Index;
