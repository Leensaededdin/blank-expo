let currentState = welcoming;
let completedOrders = 0;

export function handleInput(sInput) {
  return currentState(sInput);
}

export function clearInput() {
  currentState = welcoming;
}

export function getCompletedOrders() {
  return completedOrders;
}

function welcoming() {
  let aReturn = [];
  currentState = reserving;
  aReturn.push("Welcome to Rich's Food Ordering Loyalty App.");
  aReturn.push("Would you like to place an order today?");
  return aReturn;
}

function reserving(sInput) {
  let aReturn = [];
  const input = sInput ? sInput.toLowerCase() : "";

  if (input.startsWith("y")) {
    completedOrders += 1;
    currentState = orderingFood;
    aReturn.push("Great! What would you like to order?");
    aReturn.push("You can type something like: burger, pizza, fries, shawarma");
  } else {
    currentState = welcoming;
    aReturn.push("No problem.");
    aReturn.push("Come back anytime to place an order.");
  }

  return aReturn;
}

function orderingFood(sInput) {
  let aReturn = [];
  const item = sInput ? sInput.trim() : "";

  if (item.length === 0) {
    aReturn.push("Please type the food item you want.");
    return aReturn;
  }

  currentState = confirmingOrder;
  aReturn.push(`You chose: ${item}`);
  aReturn.push("Would you like to confirm this order?");
  return aReturn;
}

function confirmingOrder(sInput) {
  let aReturn = [];
  const input = sInput ? sInput.toLowerCase() : "";

  if (input.startsWith("y")) {
    currentState = welcoming;

    const ordersLeft = 10 - (completedOrders % 10);
    if (completedOrders % 10 === 0) {
      aReturn.push("Order confirmed!");
      aReturn.push("Congrats — this is your 10th order, so it is FREE!");
    } else {
      aReturn.push("Order confirmed!");
      aReturn.push(`You have completed ${completedOrders} order(s).`);
      aReturn.push(`${ordersLeft} more order(s) until your 10th order is free.`);
    }
  } else {
    currentState = welcoming;
    completedOrders -= 1;
    if (completedOrders < 0) completedOrders = 0;
    aReturn.push("Order cancelled.");
    aReturn.push("You can start again anytime.");
  }

  return aReturn;
}