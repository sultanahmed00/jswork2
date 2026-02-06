function biryaniOrder() {
  let price = 0;

  let type = prompt("Chicken or Beef?").toLowerCase();
  let size = prompt("Size? (small / medium / large)").toLowerCase();

  if (size === "small") price = 200;
  else if (size === "medium") price = 350;
  else if (size === "large") price = 500;
  else {
    alert("Invalid size ❌");
    return;
  }

  let coldDrink = prompt("Add Cold Drink? (yes / no)").toLowerCase();
  if (coldDrink === "yes") price += 100;

  alert(
    `Your Order:
Item: Biryani
Type: ${type}
Size: ${size}
Cold Drink: ${coldDrink}
Total Price: Rs. ${price}`
  );
}

function pizzaOrder() {
  let price = 0;

  let type = prompt("Chicken or Beef?").toLowerCase();
  let size = prompt("Size? (small / medium / large)").toLowerCase();
  let flavour = prompt("Flavour? (Fajita / hot chicken / Chicken Tikka)").toLowerCase();

  if (size === "small") price = 600;
  else if (size === "medium") price = 900;
  else if (size === "large") price = 1200;
  else {
    alert("Invalid size ❌");
    return;
  }

  let topping = prompt("Extra Topping? (chicken / cheese / ketchup / none)").toLowerCase();

  if (topping === "chicken") price += 150;
  else if (topping === "cheese") price += 100;
  else if (topping === "ketchup") price += 50;

  alert(
    `Your Order:
Item: Pizza
Type: ${type}
Size: ${size}
Flavour: ${flavour}
Extra Topping: ${topping}
Total Price: Rs. ${price}`
  );
}
function biryaniOrder() {
  let price = 0;

  let type = prompt("Chicken or Beef?").toLowerCase();
  let size = prompt("Size? (small / medium / large)").toLowerCase();

  if (size === "small") price = 200;
  else if (size === "medium") price = 350;
  else if (size === "large") price = 500;
  else {
    alert("Invalid size ❌");
    return;
  }

  let coldDrink = prompt("Add Cold Drink? (yes / no)").toLowerCase();
  if (coldDrink === "yes") price += 100;

  alert(
    `Your Order:
Item: Biryani
Type: ${type}
Size: ${size}
Cold Drink: ${coldDrink}
Total Price: Rs. ${price}`
  );
}

function pizzaOrder() {
  let price = 0;

  let type = prompt("Chicken or Beef?").toLowerCase();
  let size = prompt("Size? (small / medium / large)").toLowerCase();
  let flavour = prompt("Flavour? (Fajita / Seekh / Chicken Tikka)").toLowerCase();

  if (size === "small") price = 600;
  else if (size === "medium") price = 900;
  else if (size === "large") price = 1200;
  else {
    alert("Invalid size ❌");
    return;
  }

  let topping = prompt("Extra Topping? (chicken / cheese / ketchup / none)").toLowerCase();

  if (topping === "chicken") price += 150;
  else if (topping === "cheese") price += 100;
  else if (topping === "ketchup") price += 50;

  alert(
    `Your Order:
Item: Pizza
Type: ${type}
Size: ${size}
Flavour: ${flavour}
Extra Topping: ${topping}
Total Price: Rs. ${price}`
  );
}

let order = prompt("What do you want to eat? (biryani / pizza)").toLowerCase();

if (order === "biryani") {
  biryaniOrder();
} else if (order === "pizza") {
  pizzaOrder();
} else {
  alert("Item not available ");
}
