// Maps every dish id to its own photo. No photo is shared between dishes.
// Files live in public/images/menu/<folder>/:
//   <id>.jpg        1200 x 900, shown in the dish details
//   <id>-card.webp   640 x 480, shown on the menu cards
const photo = (folder, id, alt) => ({
  image: `/images/menu/${folder}/${id}.jpg`,
  thumbnail: `/images/menu/${folder}/${id}-card.webp`,
  alt,
});

const photos = [
  // folder, dish id, description for screen readers
  ["breakfast", "english-breakfast", "Full English breakfast with eggs, sausages, beans, mushrooms and tomato"],
  ["breakfast", "spanish-omlette", "Thick golden Spanish omelette on a white plate"],
  ["breakfast", "french-toast", "Golden French toast dusted with icing sugar"],
  ["breakfast", "pancakes-honey", "Stack of pancakes with golden honey poured over the top"],
  ["breakfast", "boiled-eggs", "Halved boiled eggs with fresh herbs"],
  ["soups", "cream-of-mushroom-soup", "Creamy mushroom soup topped with croutons and herbs"],
  ["soups", "cream-of-pumpkin-soup", "Cream of pumpkin soup in a white cup with herbs"],
  ["soups", "cream-of-chicken-soup", "Creamy golden soup served with a spoon"],
  ["soups", "minestrone-soup", "Vegetable and bean soup served with rustic bread"],
  ["starters", "crispy-chicken-wings", "Basket of crispy chicken wings with a dip"],
  ["starters", "avocado-bruschetta", "Toasted bruschetta topped with avocado and cherry tomatoes"],
  ["starters", "golden-onion-rings", "Golden fried onion rings with a dip"],
  ["starters", "chicken-wings", "Glazed chicken wings on a dark plate"],
  ["salads", "caprese-salad", "Sliced tomato and mozzarella with basil"],
  ["salads", "sweet-potato-avocado-salad", "Salad bowl with sweet potato cubes and sliced avocado"],
  ["salads", "grilled-chicken-avocado-salad", "Salad with grilled chicken strips and fanned avocado"],
  ["salads", "garden-salad", "Green garden salad in a wooden bowl"],
  ["salads", "greek-salad", "Greek salad with feta, tomato, olives and red onion"],
  ["salads", "tuna-protein-salad", "Tuna salad with egg, tomato and avocado"],
  ["burgers", "classic-beef-burger", "Beef burger with lettuce, tomato and cheese"],
  ["burgers", "crispy-chicken-burger", "Burger with a crispy fried chicken fillet"],
  ["burgers", "double-trouble-burger", "Double beef burger with melted cheese"],
  ["burgers", "bbq-beef-burger", "Beef burger with melted cheese and dark caramelised onions"],
  ["burgers", "grilled-chicken-burger", "Grilled chicken burger served with fries"],
  ["burgers", "loaded-beef-fries", "Fries topped with sliced beef and sauce"],
  ["burgers", "shawarma-chicken", "Chicken shawarma wrap with pickles and garlic sauce"],
  ["burgers", "beef-steak-sandwich", "Long sandwich filled with sliced beef and sauce"],
  ["fries", "garlic-fries", "Seasoned fries sprinkled with herbs"],
  ["fries", "plain-fries", "Bowl of plain golden fries"],
  ["main-meals", "alfredo-chicken-pasta", "Creamy pasta with pieces of chicken"],
  ["main-meals", "stir-fried-beef-with-rice", "Stir-fried beef with rice, broccoli and carrot"],
  ["main-meals", "mutton-chicken-biryani", "Biryani served in a white bowl"],
  ["main-meals", "butter-chicken-tikka", "Butter chicken with a swirl of cream"],
  ["main-meals", "beef-steak-steamed-vegetables", "Grilled beef steak with steamed vegetables"],
  ["main-meals", "garlic-butter-prawns", "Prawns with garlic and herbs in a dark dish"],
  ["main-meals", "grilled-lamb-chops", "Grilled lamb chops on a wooden board"],
  ["main-meals", "chicken-breast-sweet-potatoes", "Chicken breast with green beans and orange root vegetables"],
  ["pizza", "margherita-pizza", "Margherita pizza with mozzarella and basil"],
  ["pizza", "pepperoni-pizza", "Pepperoni pizza with a golden crust"],
  ["pizza", "bbq-chicken-pizza", "Chicken pizza drizzled with BBQ sauce"],
  ["pizza", "vegetarian-supreme-pizza", "Vegetable pizza with peppers, olives, mushrooms and onion"],
  ["pizza", "meat-lovers-pizza", "Pizza topped with pepperoni and sliced sausage"],
  ["outside-the-menu", "salmon-vegetables", "Grilled salmon with vegetables and sauce"],
  ["additional-accompaniments", "roasted-potatoes", "Roasted potatoes with fresh herbs"],
  ["additional-accompaniments", "potato-wedges-additional", "Close view of roasted potato wedges"],
  ["additional-accompaniments", "asparagus-vegetables", "Asparagus and green vegetables on a white plate"],
];

export const menuImages = Object.fromEntries(
  photos.map(([folder, id, alt]) => [id, photo(folder, id, alt)]),
);
