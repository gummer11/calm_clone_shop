import { Leaf } from "lucide-react";

const ShopFooter = () => (
  <footer className="border-t border-border bg-secondary/30 py-12">
    <div className="container flex flex-col items-center gap-4 text-center">
      <div className="flex items-center gap-2">
        <Leaf className="h-5 w-5 text-primary" />
        <span className="font-serif text-lg text-foreground">Belső Béke</span>
      </div>
      <p className="max-w-[45ch] text-sm text-muted-foreground leading-relaxed">
        Természetes anti-stressz termékek, amelyeket szívvel és gondossággal válogattunk össze a te nyugalmadért.
      </p>
      <p className="text-xs text-muted-foreground/60">© 2026 Belső Béke. Minden jog fenntartva.</p>
    </div>
  </footer>
);

export default ShopFooter;
