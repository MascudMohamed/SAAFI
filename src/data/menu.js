// SAAFI menu data, transcribed from the printed menu.
// This is the only file you need to edit to change a dish, price or description.
//
//   id          unique, never reused. Also the photo's file name (see menuImages.js)
//   name        exactly as printed on the menu
//   price       number in Kenyan Shillings, or null to show "Price on request"
//   options     optional preparations printed on the menu
import { menuImages } from "./menuImages.js";

const CURRENCY = "Ksh";

const sections = [
  {
    id: "breakfast",
    name: "Breakfast",
    items: [
      { id: "english-breakfast", name: "English Breakfast", price: 1000, description: "The classic cooked breakfast, for a generous start to the day." },
      { id: "spanish-omlette", name: "Spanish Omlette", price: 499, description: "A hearty Spanish-style omelette." },
      { id: "egg-white-omlette", name: "Egg white Omlette", price: 300, description: "A light omelette made with egg whites." },
      { id: "samosa", name: "3 Samosa (pair)", price: 450, description: "Golden, crisp samosas." },
      { id: "french-toast", name: "French Toast", price: 450, description: "Golden French toast, a sweet morning favourite." },
      { id: "pancakes-honey", name: "Pancakes & Honey", price: 500, description: "Soft pancakes served with honey." },
      { id: "boiled-eggs", name: "Boiled Eggs (2)", price: 200, description: "Two boiled eggs, simple and satisfying." },
    ],
  },
  {
    id: "soups",
    name: "Soups",
    items: [
      { id: "cream-of-mushroom-soup", name: "Cream of Mushroom soup", price: 850, description: "Smooth, creamy mushroom soup." },
      { id: "cream-of-pumpkin-soup", name: "Cream of Pumpkin soup", price: 850, description: "Velvety pumpkin soup with a gentle sweetness." },
      { id: "cream-of-chicken-soup", name: "Cream of Chicken soup", price: 999, description: "Comforting, creamy chicken soup." },
      { id: "french-onion-soup", name: "French Onion soup", price: 850, description: "The French classic, built around onions." },
      { id: "minestrone-soup", name: "Minestrone soup", price: 999, description: "Italian-style vegetable soup." },
      { id: "hot-and-sour-soup", name: "Hot and Sour soup", price: 850, description: "A warming soup with heat and tang." },
      { id: "bone-soup", name: "Bone soup", price: 600, description: "A traditional, nourishing bone soup." },
    ],
  },
  {
    id: "starters",
    name: "Starters",
    items: [
      { id: "crispy-chicken-wings", name: "Crispy Chicken Wings (6 pcs)", price: 999, description: "Six crisp, golden chicken wings." },
      { id: "chicken-lollipops", name: "Chicken Lollipops (6 pcs)", price: 999, description: "Six chicken lollipops, made for sharing." },
      { id: "avocado-bruschetta", name: "Avocado Bruschetta (3 pcs)", price: 600, description: "Three pieces of toasted bruschetta topped with avocado." },
      { id: "golden-onion-rings", name: "Golden Onion Rings (6 pcs)", price: 600, description: "Six golden, crunchy onion rings." },
      { id: "chicken-wings", name: "Chicken Wings", price: null, description: "Chicken wings in your choice of flavour.", optionsLabel: "Available flavours", options: ["Honey glazed", "Pepper", "BBQ"] },
    ],
  },
  {
    id: "salads",
    name: "Salads",
    items: [
      { id: "caprese-salad", name: "Caprese salad", price: 800, description: "The Italian classic of tomato, mozzarella and basil." },
      { id: "sweet-potato-avocado-salad", name: "Sweet potato & avocado salad", price: 1200, description: "Sweet potato and avocado in a wholesome salad." },
      { id: "grilled-chicken-avocado-salad", name: "Grilled chicken & Avocado salad", price: 1000, description: "Grilled chicken and avocado, fresh and filling." },
      { id: "garden-salad", name: "Garden Salad", price: 450, description: "A simple, fresh garden salad." },
      { id: "greek-salad", name: "Greek Salad", price: 500, description: "A bright, traditional Greek-style salad." },
      { id: "tuna-protein-salad", name: "Tuna protein Salad", price: 1200, description: "A protein-rich salad with tuna." },
    ],
  },
  {
    id: "burgers",
    name: "Burgers and Fast Foods",
    items: [
      { id: "classic-beef-burger", name: "Classic Beef burger", price: 850, description: "Our classic beef burger." },
      { id: "crispy-chicken-burger", name: "Crispy Chicken burger", price: 850, description: "A burger with crispy chicken." },
      { id: "double-trouble-burger", name: "Double Trouble burger", price: 1000, description: "The burger for a bigger appetite." },
      { id: "bbq-beef-burger", name: "BBQ Beef Burger", price: 1000, description: "A beef burger with smoky BBQ flavour." },
      { id: "grilled-chicken-burger", name: "Grilled Chicken burger", price: 850, description: "A burger with grilled chicken." },
      { id: "loaded-chicken-fries", name: "Loaded Chicken fries", price: 1200, description: "Fries generously loaded with chicken." },
      { id: "loaded-beef-fries", name: "Loaded Beef fries", price: 1200, description: "Fries generously loaded with beef." },
      { id: "shawarma-chicken", name: "Shawarma Chicken", price: 850, description: "Chicken shawarma, a street-food favourite." },
      { id: "beef-steak-sandwich", name: "Beef Steak Sandwich", price: 999, description: "A satisfying sandwich filled with beef steak." },
    ],
  },
  {
    id: "fries",
    name: "Fries",
    items: [
      { id: "chips-masala-fries", name: "Chips Masala Fries", price: 499, description: "Fries tossed in masala, a Kenyan favourite." },
      { id: "garlic-fries", name: "Garlic Fries", price: 499, description: "Fries with a savoury garlic finish." },
      { id: "poussin-fries", name: "Poussin Fries", price: 499, description: "Our Poussin fries. Ask our team about today's preparation." },
      { id: "plain-fries", name: "Plain fries", price: 300, description: "Classic golden fries." },
    ],
  },
  {
    id: "main-meals",
    name: "Main Meals",
    items: [
      { id: "alfredo-chicken-pasta", name: "Alfredo Chicken pasta", price: 1500, description: "Pasta in creamy Alfredo sauce with chicken." },
      { id: "stir-fried-beef-with-rice", name: "Stir fried Beef with Rice", price: 1099, description: "Stir-fried beef served with rice." },
      { id: "mutton-chicken-biryani", name: "Mutton / Chicken Biryani", price: 1099, description: "Fragrant spiced biryani with your choice of meat.", optionsLabel: "Choose from", options: ["Mutton", "Chicken"] },
      { id: "classic-mutton-korma", name: "Classic Mutton Korma", price: 1200, description: "Mutton in a classic korma." },
      { id: "butter-chicken-tikka", name: "Butter Chicken Tikka", price: 1099, description: "Chicken tikka in a buttery sauce." },
      { id: "chicken-mutton-curry", name: "Chicken / Mutton Curry", price: 999, description: "A warming curry with your choice of meat.", optionsLabel: "Choose from", options: ["Chicken", "Mutton"] },
      { id: "ugali-fish-spinach", name: "Ugali (Samaki / Fish) with Spinach", price: 1200, description: "Ugali served with fish and spinach." },
      { id: "beef-steak-steamed-vegetables", name: "Beef Steak + Steamed vegetables", price: 1100, description: "Beef steak with steamed vegetables." },
      { id: "chicken-pepper-steak", name: "Chicken pepper steak", price: 1200, description: "Chicken steak with a peppery character." },
      { id: "garlic-butter-prawns", name: "Garlic Butter prawns / Shrimps", price: 1500, description: "Prawns or shrimps in garlic butter." },
      { id: "grilled-lamb-chops", name: "Grilled lamb chops", price: 1500, description: "Lamb chops from the grill." },
      { id: "slow-braised-lamb-shank", name: "Slow braised Lamb Shank", price: 1500, description: "Lamb shank, slowly braised until tender." },
      { id: "chicken-breast-sweet-potatoes", name: "Chicken Breast + Sweet potatoes + vegetables", price: 1300, description: "Chicken breast with sweet potatoes and vegetables." },
    ],
  },
  {
    id: "vegetarian",
    name: "Vegetarian",
    items: [
      { id: "vegetable-coconut-curry", name: "Vegetable Coconut curry + Rice", price: 1000, description: "Vegetables in coconut curry, served with rice." },
      { id: "stuffed-bell-peppers", name: "Stuffed bell peppers", price: 800, description: "Bell peppers with a vegetarian filling." },
      { id: "dal-tadka", name: "Dal Tadka", price: 1200, description: "Lentils finished with a spiced tempering." },
    ],
  },
  {
    id: "accompaniments",
    name: "Accompaniments",
    items: [
      { id: "mashed-potatoes", name: "Mashed potatoes", price: 400, description: "Smooth, comforting mashed potatoes." },
      { id: "sweet-potatoes-portion", name: "Sweet potatoes portion", price: 400, description: "A side portion of sweet potatoes." },
      { id: "plain-white-basmati-rice", name: "Plain White Basmati Rice", price: 300, description: "Plain white basmati rice." },
      { id: "potato-wedges", name: "Potato Wedges", price: 400, description: "A side of potato wedges." },
      { id: "naan", name: "Naan (Butter, Garlic, plain)", price: 150, description: "Naan bread, three ways.", optionsLabel: "Choose from", options: ["Butter", "Garlic", "Plain"] },
      { id: "chapati", name: "Chapati", price: 150, description: "Soft, layered chapati." },
      { id: "ugali", name: "Ugali", price: 1300, description: "The Kenyan staple, made from maize meal." },
      { id: "mandi-rice", name: "Mandi Rice", price: 400, description: "Fragrant mandi-style rice." },
    ],
  },
  {
    id: "pizza",
    name: "Pizza",
    items: [
      { id: "margherita-pizza", name: "Margherita Pizza", price: 1150, description: "The timeless tomato and mozzarella pizza." },
      { id: "pepperoni-pizza", name: "Pepperoni Pizza", price: 1400, description: "Pizza topped with pepperoni." },
      { id: "bbq-chicken-pizza", name: "BBQ Pizza (Chicken)", price: 1499, description: "Chicken pizza with BBQ flavour." },
      { id: "hawaiian-pizza", name: "Hawaiian Pizza (Chickenham)", price: 1499, description: "Hawaiian-style pizza with chicken ham." },
      { id: "vegetarian-supreme-pizza", name: "Vegetarian Supreme", price: 1150, description: "A vegetarian pizza with plenty on top." },
      { id: "meat-lovers-pizza", name: "Meat lovers pizza", price: 1600, description: "A pizza for those who love it meaty." },
    ],
  },
  {
    id: "outside-the-menu",
    name: "Outside the Menu",
    items: [
      { id: "salmon-vegetables", name: "Salmon fish + vegetables", price: 2500, description: "Salmon with vegetables, prepared the way you like it.", optionsLabel: "Available preparations", options: ["Teriyaki salmon", "Grilled salmon", "Pan-seared salmon", "Honey glazed"] },
      { id: "mackerel-vegetables-rice", name: "Fish Mackerel + vegetables + Rice", price: 1999, description: "Mackerel served with vegetables and rice." },
      { id: "indigenous-chicken-dhania", name: "Indigenous chicken Dhania ½ + vegetable", price: 2000, description: "Half an indigenous chicken with dhania (coriander) and vegetables." },
      { id: "tilapia-white-sauce", name: "Tilapia in white sauce + vegetables", price: 1500, description: "Tilapia in white sauce with vegetables." },
    ],
  },
  {
    id: "additional-accompaniments",
    name: "Additional Accompaniments",
    items: [
      { id: "vegetable-fried-rice", name: "Vegetable fried Rice", price: 650, description: "Fried rice with vegetables." },
      { id: "egg-fried-rice", name: "Egg fried Rice", price: 650, description: "Fried rice with egg." },
      { id: "roasted-potatoes", name: "Roasted potatoes", price: 489, description: "Golden roasted potatoes." },
      { id: "potato-wedges-additional", name: "Potato Wedges", price: 489, description: "A side of potato wedges." },
      { id: "rice-pilaf", name: "Rice Pilaf", price: 650, description: "Aromatic rice pilaf." },
      { id: "asparagus-vegetables", name: "Asparagus vegetables", price: 450, description: "Asparagus, served as a vegetable side." },
      { id: "sauteed-vegetables", name: "Sautéed vegetables", price: 450, description: "A side of sautéed vegetables." },
    ],
  },
];

/** Categories in menu order, each dish joined with its category name and photo. */
export const categories = sections.map((section) => ({
  ...section,
  items: section.items.map((item) => ({
    ...item,
    category: section.name,
    currency: CURRENCY,
    ...menuImages[item.id],
  })),
}));

export const allItems = categories.flatMap((category) => category.items);

export function formatPrice({ price, currency }) {
  return price === null ? "Price on request" : `${currency} ${price.toLocaleString("en-KE")}`;
}
