import pressedsandwich from "../assets/foodCategories/CapreseSandwich.webp";
import wrap from "../assets/foodCategories/wrap.webp"
import salad from "../assets/foodCategories/Nicoise Salad Mocha 2.webp"
import smoothy from "../assets/background_images/pink_dragon_27_01_26.webp";
import cake from "../assets/foodCategories/NutellaMarshmallow3.webp"
import milkshakecoffe from "../assets/foodCategories/Arabian Cake Shake.webp"
import sides from "../assets/foodCategories/Header 6.webp"
import pastha from "../assets/foodCategories/PenneCheeseSauceBaconSocial.webp"
//Sandwiches
import BBQChicken from "../assets/foodCategories/sandwich/BBQ Chicken - Social 2.jpg"
import BBQChicensocial from "../assets/foodCategories/sandwich/BBQ Chicken - Social.jpg"
import BBQChickethre from "../assets/foodCategories/sandwich/BBQ Chicken.jpg"
import eggpresssnad from "../assets/foodCategories/sandwich/Bacon and Egg Press Sandwich.jpg"
import seasor from "../assets/foodCategories/sandwich/Chicken Caesar Salad Sandwich - Social 2.jpg"
import capre from "../assets/foodCategories/sandwich//CapreseSandwich.jpg"

//WRAPS
import falafelsocial from "../assets/foodCategories/wrap/BBQ Chicken Wrap - Social.jpg"
import falafelwrap from "../assets/foodCategories/wrap/Bacon and Egg Press Wrap.jpg"
import chickenshawarma from "../assets/foodCategories/wrap/Bombay Special Wrap - Social 2.jpg"
import veggiesupreme from "../assets/foodCategories/wrap/Bombay Special Wrap - Social.jpg"
import CHickenseasor from "../assets/foodCategories/wrap/Chicken Caesar Salad Wrap - Social 3.jpg";

//Salads
import bombaymixsalad from "../assets/foodCategories/salad/Bacon and Egg Salad (1).jpg"
import tunanicoisesalad from "../assets/foodCategories/salad/Bombay Mix Salad + Nicoise + Tomato Soup.jpg"
import grilledchickensalad from "../assets/foodCategories/salad/Chicken Quinoa Salad - Social.jpg"
import falafelsalad from "../assets/foodCategories/salad/Mediterrean Salad.jpg"
import greekSalad from "../assets/foodCategories/salad/Nicoise Salad + Mocha 2.jpg"

//smoothies
import classiclatte from "../assets/foodCategories/smoothies/beat the heat.png"
import mangosmoothie from "../assets/foodCategories/smoothies/black detox.png"
import freshorangejuice from "../assets/foodCategories/smoothies/caribbean kiss.png"
import pennecheesesaucebacon from "../assets/foodCategories/smoothies/green power.png"
import chickenalfredo from "../assets/foodCategories/smoothies/strawberry breeze.png"

// cakes
import bananacake from "../assets/foodCategories/cakes/Banana Cake.jpg"
import chocolatefudge from "../assets/foodCategories/cakes/Carrot Cake.jpg"
import nutellamarshmallow from "../assets/foodCategories/cakes/Chocolate Cake.jpg"
import redvelvet from "../assets/foodCategories/cakes/Combo 4.jpg"
import tiramisu from "../assets/foodCategories/cakes/Date Cake - Social.jpg";

// Milkshakes & Coffee
import coffee from "../assets/foodCategories/shakes/Americano - Social.jpg"
import milkshake from "../assets/foodCategories/shakes/Arabian Cake Shake (1).jpg"
import arabiancakeshake from "../assets/foodCategories/shakes/Caffe Frappe - Social.jpg"
import vanilla from "../assets/foodCategories/shakes/Cappuccino.jpg"
import strawberry from "../assets/foodCategories/shakes/Latte.jpg"


export interface MenuItem {
  id: string;
  name: string;
  description: string;
  image: string;
  prices: {
    paperboy?: number;
    big?: number;
    bigger?: number;
  };
  isVeg: boolean;
  isSpicy?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  image: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'pressed-sandwiches',
    name: 'Pressed Sandwiches',
    image: pressedsandwich,
    items: [
      {
        id: 'pressmans-heat-veg',
        name: "Pressman's Heat VEG (Very Spicy)",
        description: 'Corn, peas, potatoes, diced fresh green chillies, onion, cheese',
        image: BBQChicken,
        prices: { paperboy: 21, big: 36, bigger: 44 },
        isVeg: true,
        isSpicy: true,
      },
      {
        id: 'pressmans-heat-chicken',
        name: "Pressman's Heat Chicken (Very Spicy)",
        description: 'A super spicy, double decker sandwich with tender chicken',
        image: capre,
        prices: { paperboy: 25, big: 42, bigger: 52 },
        isVeg: false,
        isSpicy: true,
      },
      {
        id: 'classic-cheese',
        name: 'Classic Cheese Melt',
        description: 'Triple cheese blend with herbs on multigrain bread',
        image: seasor,
        prices: { paperboy: 18, big: 32, bigger: 40 },
        isVeg: true,
      },
      {
        id: 'bbq-chicken',
        name: 'BBQ Chicken Pressed',
        description: 'Smoky BBQ chicken with caramelized onions and cheese',
        image: eggpresssnad,
        prices: { paperboy: 24, big: 40, bigger: 50 },
        isVeg: false,
      },
      {
        id: 'bbq-chicken',
        name: 'BBQ Chicken Pressed',
        description: 'Smoky BBQ chicken with caramelized onions and cheese',
        image: BBQChickethre,
        prices: { paperboy: 24, big: 40, bigger: 50 },
        isVeg: false,
      },
    ],
  },
  {
    id: 'wraps-combos',
    name: 'Wraps Combos',
    image: wrap,
    items: [
      {
        id: 'falafel-wrap',
        name: 'Mediterranean Falafel Wrap',
        description: 'Crispy falafel, hummus, fresh veggies, tahini sauce',
        image: falafelsocial,
        prices: { paperboy: 22, big: 38, bigger: 46 },
        isVeg: true,
      },
      {
        id: 'chicken-shawarma',
        name: 'Chicken Shawarma Wrap',
        description: 'Spiced chicken, garlic sauce, pickled vegetables',
        image: chickenshawarma,
        prices: { paperboy: 26, big: 44, bigger: 54 },
        isVeg: false,
      },
      {
        id: 'veggie-supreme',
        name: 'Veggie Supreme Combo',
        description: 'Grilled vegetables, pesto, mozzarella with wedges',
        image: veggiesupreme,
        prices: { paperboy: 20, big: 35, bigger: 43 },
        isVeg: true,
      },
      {
        id: 'veggie-supreme',
        name: 'Veggie Supreme Combo',
        description: 'Grilled vegetables, pesto, mozzarella with wedges',
        image: falafelwrap,
        prices: { paperboy: 20, big: 35, bigger: 43 },
        isVeg: true,
      },
      {
        id: 'veggie-supreme',
        name: 'Veggie Supreme Combo',
        description: 'Grilled vegetables, pesto, mozzarella with wedges',
        image: CHickenseasor,
        prices: { paperboy: 20, big: 35, bigger: 43 },
        isVeg: true,
      },
    ],
  },
  {
    id: 'fresh-salads',
    name: 'Freshly Made Salads',
    image: salad,
    items: [
      {
        id: 'caesar-salad',
        name: 'Classic Caesar Salad',
        description: 'Crisp romaine, parmesan, croutons, caesar dressing',
        image: bombaymixsalad,
        prices: { paperboy: 18, big: 30, bigger: 38 },
        isVeg: true,
      },
      {
        id: 'greek-salad',
        name: 'Mediterranean Greek Salad',
        description: 'Feta, olives, cucumber, tomatoes, oregano vinaigrette',
        image: tunanicoisesalad,
        prices: { paperboy: 20, big: 34, bigger: 42 },
        isVeg: true,
      },
      {
        id: 'grilled-chicken-salad',
        name: 'Grilled Chicken Power Bowl',
        description: 'Quinoa, grilled chicken, avocado, mixed greens',
        image: grilledchickensalad,
        prices: { paperboy: 28, big: 46, bigger: 56 },
        isVeg: false,
      },
      {
        id: 'grilled-chicken-salad',
        name: 'Grilled Chicken Power Bowl',
        description: 'Quinoa, grilled chicken, avocado, mixed greens',
        image: falafelsalad,
        prices: { paperboy: 28, big: 46, bigger: 56 },
        isVeg: false,
      },
      {
        id: 'grilled-chicken-salad',
        name: 'Grilled Chicken Power Bowl',
        description: 'Quinoa, grilled chicken, avocado, mixed greens',
        image: greekSalad,
        prices: { paperboy: 28, big: 46, bigger: 56 },
        isVeg: false,
      },
    ],
  },
  {
    id: 'beverages',
    name: 'Smoothies',
    image: smoothy,
    items: [
      {
        id: 'classic-latte',
        name: 'Classic Latte',
        description: 'Smooth espresso with steamed milk',
        image: classiclatte,
        prices: { paperboy: 14, big: 18 },
        isVeg: true,
      },
      {
        id: 'mango-smoothie',
        name: 'Tropical Mango Smoothie',
        description: 'Fresh mango, yogurt, honey blend',
        image: mangosmoothie,
        prices: { paperboy: 16, big: 22 },
        isVeg: true,
      },
      {
        id: 'fresh-orange',
        name: 'Fresh Orange Juice',
        description: 'Freshly squeezed oranges, no added sugar',
        image: freshorangejuice,
        prices: { paperboy: 12, big: 18 },
        isVeg: true,
      },
      {
        id: 'fresh-orange',
        name: 'Fresh Orange Juice',
        description: 'Freshly squeezed oranges, no added sugar',
        image: chickenalfredo,
        prices: { paperboy: 12, big: 18 },
        isVeg: true,
      },
      {
        id: 'fresh-orange',
        name: 'Fresh Orange Juice',
        description: 'Freshly squeezed oranges, no added sugar',
        image: pennecheesesaucebacon,
        prices: { paperboy: 12, big: 18 },
        isVeg: true,
      },
    ],
  },
  {
    id: 'party-packs',
    name: 'Pressed Cakes',
    image: cake,
    items: [
      {
        id: 'mini-sandwich-platter',
        name: 'Mini Sandwich Platter',
        description: '12 assorted mini pressed sandwiches',
        image: bananacake,
        prices: { big: 85, bigger: 120 },
        isVeg: true,
      },
      {
        id: 'combo-feast',
        name: 'Combo Feast Pack',
        description: '6 sandwiches, 2 salads, 6 beverages',
        image: chocolatefudge,
        prices: { big: 150, bigger: 220 },
        isVeg: false,
      },
      {
        id: 'combo-feast',
        name: 'Combo Feast Pack',
        description: '6 sandwiches, 2 salads, 6 beverages',
        image: nutellamarshmallow,
        prices: { big: 150, bigger: 220 },
        isVeg: false,
      },
      {
        id: 'combo-feast',
        name: 'Combo Feast Pack',
        description: '6 sandwiches, 2 salads, 6 beverages',
        image: redvelvet,
        prices: { big: 150, bigger: 220 },
        isVeg: false,
      },
      {
        id: 'combo-feast',
        name: 'Combo Feast Pack',
        description: '6 sandwiches, 2 salads, 6 beverages',
        image: tiramisu,
        prices: { big: 150, bigger: 220 },
        isVeg: false,
      },
    ],
  },
  {
    id: 'salad-combos',
    name: 'Milkshakes & Coffee',
    image: milkshakecoffe,
    items: [
      {
        id: 'bombay-mix-salad',
        name: 'Bombay Mix Salad',
        description: 'Indian spiced chickpeas, cucumber, tomato, mint chutney',
        image:coffee ,
        prices: { paperboy: 22, big: 36, bigger: 44 },
        isVeg: true,
      },
      {
        id: 'nicoise-salad',
        name: 'Tuna Nicoise Salad',
        description: 'Seared tuna, eggs, olives, green beans, potatoes',
        image:milkshake ,
        prices: { paperboy: 30, big: 48, bigger: 58 },
        isVeg: false,
      },
      {
        id: 'nicoise-salad',
        name: 'Tuna Nicoise Salad',
        description: 'Seared tuna, eggs, olives, green beans, potatoes',
        image:arabiancakeshake ,
        prices: { paperboy: 30, big: 48, bigger: 58 },
        isVeg: false,
      },
      {
        id: 'nicoise-salad',
        name: 'Tuna Nicoise Salad',
        description: 'Seared tuna, eggs, olives, green beans, potatoes',
        image:vanilla ,
        prices: { paperboy: 30, big: 48, bigger: 58 },
        isVeg: false,
      },
      {
        id: 'nicoise-salad',
        name: 'Tuna Nicoise Salad',
        description: 'Seared tuna, eggs, olives, green beans, potatoes',
        image:strawberry ,
        prices: { paperboy: 30, big: 48, bigger: 58 },
        isVeg: false,
      },
    ],
  },
  {
    id: 'pastha-combos',
    name: 'Pasta',
    image: pastha,
    items: [
      {
        id: 'bombay-mix-salad',
        name: 'Bombay Mix Salad',
        description: 'Indian spiced chickpeas, cucumber, tomato, mint chutney',
        image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
        prices: { paperboy: 22, big: 36, bigger: 44 },
        isVeg: true,
      },
      {
        id: 'nicoise-salad',
        name: 'Tuna Nicoise Salad',
        description: 'Seared tuna, eggs, olives, green beans, potatoes',
        image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=600',
        prices: { paperboy: 30, big: 48, bigger: 58 },
        isVeg: false,
      },
    ],
  },
  {
    id: 'fries-sides',
    name: 'Fries & Sides',
    image: sides,
    items: [
      {
        id: 'bombay-mix-salad',
        name: 'Bombay Mix Salad',
        description: 'Indian spiced chickpeas, cucumber, tomato, mint chutney',
        image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
        prices: { paperboy: 22, big: 36, bigger: 44 },
        isVeg: true,
      },
      {
        id: 'nicoise-salad',
        name: 'Tuna Nicoise Salad',
        description: 'Seared tuna, eggs, olives, green beans, potatoes',
        image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=600',
        prices: { paperboy: 30, big: 48, bigger: 58 },
        isVeg: false,
      },
    ],
  },
];
