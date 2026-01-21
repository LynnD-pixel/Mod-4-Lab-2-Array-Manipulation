// Task 1: Create an array which represents the shopping cart
let shoppingList = [];

// selecting all the elements that we need DOM
let itemInput = document.getElementById("itemInput");
let addItemButton = document.getElementById("addItemButton");
let removeItemButton = document.getElementById("removeItemButton");
let cartList = document.getElementById("cart");

// Write a function called addItem that takes an item as a parameter and adds it to the shoppingList array.
function addItem (item) {

  if (item === "") {
    alert("Please enter an item!");
    return;
  }
  if (!shoppingList.includes(item)) {
    shoppingList.push(item);
  }
}

// Add a click event to the "Add Item" button
addItemButton.addEventListener("click", function () {
  
  let item = itemInput.value.trim();
  addItem(item);
  renderCart(); 
  itemInput.value = "";
}); 

// Remove last item button
removeItemButton.addEventListener("click", function () {
  shoppingList.pop();
  renderCart();
});
 
// Render list
  function renderCart() {
  cartList.innerHTML = "";
  
  for (let i = 0; i < shoppingList.length; i++) {
    let listItem = document.createElement("li");
    listItem.innerText = shoppingList[i];
    cartList.appendChild(listItem);
  }
}