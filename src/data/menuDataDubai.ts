import type { MenuCategory } from "./menuData";

// Import same images as placeholders — replace with Dubai-specific images later
import pressedsandwich from "../assets/foodCategories/CapreseSandwich.webp";
import wrap from "../assets/foodCategories/wrap.webp";
import salad from "../assets/foodCategories/Nicoise Salad Mocha 2.webp";
import smoothy from "../assets/background_images/pink_dragon_27_01_26.webp";
import cake from "../assets/foodCategories/NutellaMarshmallow3.webp";
import milkshakecoffe from "../assets/foodCategories/Arabian Cake Shake.webp";
import sides from "../assets/foodCategories/Header 6.webp";
import pastha from "../assets/foodCategories/PenneCheeseSauceBaconSocial.webp";

import BBQChicken from "../assets/foodCategories/sandwich/BBQ Chicken - Social 2.jpg";
import capre from "../assets/foodCategories/sandwich//CapreseSandwich.jpg";
import falafelsocial from "../assets/foodCategories/wrap/BBQ Chicken Wrap - Social.jpg";
import chickenshawarma from "../assets/foodCategories/wrap/Bombay Special Wrap - Social 2.jpg";
import bombaymixsalad from "../assets/foodCategories/salad/Bacon and Egg Salad (1).jpg";
import greekSalad from "../assets/foodCategories/salad/Nicoise Salad + Mocha 2.jpg";
import classiclatte from "../assets/foodCategories/smoothies/beat the heat.png";
import mangosmoothie from "../assets/foodCategories/smoothies/black detox.png";
import bananacake from "../assets/foodCategories/cakes/Banana Cake.jpg";
import chocolatefudge from "../assets/foodCategories/cakes/Carrot Cake.jpg";
import coffee from "../assets/foodCategories/shakes/Americano - Social.jpg";
import milkshake from "../assets/foodCategories/shakes/Arabian Cake Shake (1).jpg";

export const dubaiMenuCategories: MenuCategory[] = [
  {
    id: "pressed-sandwiches",
    name: "Premium Sandwiches",
    image: pressedsandwich,
    items: [
      {
        id: "dubai-shawarma-press",
        name: "Shawarma Press",
        description: "Spiced lamb shawarma with pickles, garlic sauce on Arabic bread",
        image: BBQChicken,
        prices: { paperboy: 25, big: 42, bigger: 52 },
        isVeg: false,
      },
      {
        id: "dubai-halloumi-press",
        name: "Grilled Halloumi Press",
        description: "Grilled halloumi, zaatar, tomatoes, mint on sourdough",
        image: capre,
        prices: { paperboy: 22, big: 38, bigger: 46 },
        isVeg: true,
      },
    ],
  },
  {
    id: "wraps-combos",
    name: "Arabic Wraps",
    image: wrap,
    items: [
      {
        id: "dubai-falafel-wrap",
        name: "Classic Falafel Wrap",
        description: "Crunchy falafel, hummus, tabbouleh, tahini in Arabic bread",
        image: falafelsocial,
        prices: { paperboy: 20, big: 35, bigger: 43 },
        isVeg: true,
      },
      {
        id: "dubai-chicken-shawarma",
        name: "Chicken Shawarma Wrap",
        description: "Marinated chicken, garlic toum, pickled turnips",
        image: chickenshawarma,
        prices: { paperboy: 24, big: 40, bigger: 50 },
        isVeg: false,
      },
    ],
  },
  {
    id: "fresh-salads",
    name: "Fresh Salads",
    image: salad,
    items: [
      {
        id: "dubai-fattoush",
        name: "Fattoush Salad",
        description: "Crispy pita, mixed greens, pomegranate, sumac dressing",
        image: bombaymixsalad,
        prices: { paperboy: 20, big: 34, bigger: 42 },
        isVeg: true,
      },
      {
        id: "dubai-tabbouleh",
        name: "Tabbouleh",
        description: "Fresh parsley, bulgur wheat, tomatoes, lemon dressing",
        image: greekSalad,
        prices: { paperboy: 18, big: 30, bigger: 38 },
        isVeg: true,
      },
    ],
  },
  {
    id: "beverages",
    name: "Fresh Juices & Smoothies",
    image: smoothy,
    items: [
      {
        id: "dubai-karak-chai",
        name: "Karak Chai",
        description: "Traditional spiced tea with condensed milk",
        image: classiclatte,
        prices: { paperboy: 10, big: 15 },
        isVeg: true,
      },
      {
        id: "dubai-avocado-smoothie",
        name: "Avocado Date Smoothie",
        description: "Creamy avocado blended with dates and honey",
        image: mangosmoothie,
        prices: { paperboy: 18, big: 24 },
        isVeg: true,
      },
    ],
  },
  {
    id: "party-packs",
    name: "Arabic Desserts",
    image: cake,
    items: [
      {
        id: "dubai-kunafa",
        name: "Kunafa",
        description: "Traditional cheese pastry with pistachio and sugar syrup",
        image: bananacake,
        prices: { big: 35, bigger: 55 },
        isVeg: true,
      },
      {
        id: "dubai-baklava",
        name: "Baklava Assortment",
        description: "Mixed baklava with pistachio and walnut",
        image: chocolatefudge,
        prices: { big: 45, bigger: 70 },
        isVeg: true,
      },
    ],
  },
  {
    id: "salad-combos",
    name: "Arabic Coffee & Drinks",
    image: milkshakecoffe,
    items: [
      {
        id: "dubai-arabic-coffee",
        name: "Arabic Coffee",
        description: "Traditional Arabic coffee with cardamom",
        image: coffee,
        prices: { paperboy: 12, big: 18 },
        isVeg: true,
      },
      {
        id: "dubai-date-shake",
        name: "Date Milkshake",
        description: "Creamy date shake with vanilla and cinnamon",
        image: milkshake,
        prices: { paperboy: 16, big: 22 },
        isVeg: true,
      },
    ],
  },
  {
    id: "pastha-combos",
    name: "Pasta",
    image: pastha,
    items: [
      {
        id: "dubai-penne-arrabiata",
        name: "Penne Arrabiata",
        description: "Spicy tomato sauce with garlic and chili flakes",
        image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600",
        prices: { paperboy: 28, big: 42, bigger: 52 },
        isVeg: true,
      },
    ],
  },
  {
    id: "fries-sides",
    name: "Sides & Extras",
    image: sides,
    items: [
      {
        id: "dubai-hummus",
        name: "Classic Hummus",
        description: "Creamy chickpea dip with olive oil and paprika",
        image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600",
        prices: { paperboy: 12, big: 20 },
        isVeg: true,
      },
    ],
  },
];
