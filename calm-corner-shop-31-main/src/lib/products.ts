import stressBall from "@/assets/products/stress-ball.jpg";
import fidgetCube from "@/assets/products/fidget-cube.jpg";
import lavenderPillow from "@/assets/products/lavender-pillow.jpg";
import liquidHourglass from "@/assets/products/liquid-hourglass.jpg";
import hematiteStones from "@/assets/products/hematite-stones.jpg";
import infinityCube from "@/assets/products/infinity-cube.jpg";
import singingBowl from "@/assets/products/singing-bowl.jpg";
import bathSalt from "@/assets/products/bath-salt.jpg";
import bubbleKeychain from "@/assets/products/bubble-keychain.jpg";
import mossTerrarium from "@/assets/products/moss-terrarium.jpg";
import rainbowSpring from "@/assets/products/rainbow-spring.jpg";
import cedarOil from "@/assets/products/cedar-oil.jpg";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
};

export const categories = [
  "Összes",
  "Stresszoldó",
  "Fidget",
  "Aromaterápia",
  "Meditáció",
  "Természet",
] as const;

export const products: Product[] = [
  {
    id: "1",
    name: "Zsálya Stresszlabda",
    description: "Puha, illatos stresszlabda természetes zsálya illattal. Segít a feszültség oldásában.",
    price: 2490,
    category: "Stresszoldó",
    image: stressBall,
  },
  {
    id: "2",
    name: "Bambusz Fidget Kocka",
    description: "Hat oldalú, fenntartható bambuszból készült fidget kocka nyugtató kattanással.",
    price: 3990,
    category: "Fidget",
    image: fidgetCube,
  },
  {
    id: "3",
    name: "Levendula Illatpárna",
    description: "Valódi szárított levendulával töltött kis párna. Tedd az íróasztalodra vagy a párnád mellé.",
    price: 4490,
    category: "Aromaterápia",
    image: lavenderPillow,
  },
  {
    id: "4",
    name: "Folyékony Homokóra",
    description: "Lassú, hipnotikus cseppek amik segítenek a fókuszálásban és megnyugvásban.",
    price: 5990,
    category: "Meditáció",
    image: liquidHourglass,
  },
  {
    id: "5",
    name: "Mágneses Hematit Kövek",
    description: "Két mágnesezett hematit kő, amik kellemes zümmögő hangot adnak összeütközéskor.",
    price: 1990,
    category: "Természet",
    image: hematiteStones,
  },
  {
    id: "6",
    name: "Infinity Cube",
    description: "Végtelen mozgású alumínium kocka. Csendes, irodai használatra is tökéletes.",
    price: 4990,
    category: "Fidget",
    image: infinityCube,
  },
  {
    id: "7",
    name: "Tibeti Hangtál – Mini",
    description: "Kézzel kalapált réz hangtál, fa ütővel. Mély, rezonáló hang a meditációhoz.",
    price: 8990,
    category: "Meditáció",
    image: singingBowl,
  },
  {
    id: "8",
    name: "Eukaliptusz Fürdősó",
    description: "Holt-tengeri só eukaliptusz és menta illóolajjal. 400g-os üvegben.",
    price: 3490,
    category: "Aromaterápia",
    image: bathSalt,
  },
  {
    id: "9",
    name: "Szilikon Buborék Kulcstartó",
    description: "Végtelen buborékfólia érzés a zsebedben. Mosható, tartós szilikon.",
    price: 1490,
    category: "Stresszoldó",
    image: bubbleKeychain,
  },
  {
    id: "10",
    name: "Moha Terrárium Kit",
    description: "Élő mohából készíthetsz saját mini erdőt. Tartalmazza az üveget, követ és mohát.",
    price: 7490,
    category: "Természet",
    image: mossTerrarium,
  },
  {
    id: "11",
    name: "Szivárvány Rugó",
    description: "Klasszikus fém rugó hipnotikus mozgással. Finomított, prémium változat.",
    price: 2990,
    category: "Fidget",
    image: rainbowSpring,
  },
  {
    id: "12",
    name: "Cédrusa Illóolaj Roller",
    description: "10ml roll-on illóolaj keverék: cédrus, vetiver, bergamott. Könnyen felvihető.",
    price: 3290,
    category: "Aromaterápia",
    image: cedarOil,
  },
];
