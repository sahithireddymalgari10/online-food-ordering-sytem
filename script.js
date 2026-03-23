let cart = {};
let total = 0;

async function loadMenu() {
const response = await fetch('data.json');
const data = await response.json();

```
const menu = document.getElementById("menu");

data.forEach(item => {
    let div = document.createElement("div");
    div.className = "food";

    div.innerHTML = `
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="addToCart(${item.id}, '${item.name}', ${item.price})">Add</button>
    `;

    menu.appendChild(div);
});
```

}

loadMenu();

function addToCart(id, name, price) {
if(cart[id]) {
cart[id].qty += 1;
} else {
cart[id] = {name, price, qty: 1};
}

```
updateCart();
```

}

function removeItem(id) {
delete cart[id];
updateCart();
}

function updateCart() {
let cartList = document.getElementById("cart");
cartList.innerHTML = "";
total = 0;

```
for(let id in cart) {
    let item = cart[id];
    let itemTotal = item.price * item.qty;
    total += itemTotal;

    let li = document.createElement("li");
    li.innerHTML = `
        ${item.name} x${item.qty} = ₹${itemTotal}
        <button onclick="removeItem(${id})">❌</button>
    `;

    cartList.appendChild(li);
}

document.getElementById("total").textContent = "Total: ₹" + total;
```

}

function placeOrder() {
if(Object.keys(cart).length === 0) {
alert("Cart is empty!");
} else {
alert("Order placed successfully!");
cart = {};
updateCart();
}
}
