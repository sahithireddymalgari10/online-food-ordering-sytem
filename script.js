console.log("JS is working");
let cart = [];
let total = 0;

async function loadMenu() {
try {
const response = await fetch('./data.json');
const data = await response.json();

```
    const menu = document.getElementById("menu");

    data.forEach(item => {
        let div = document.createElement("div");
        div.className = "food";

        div.innerHTML = `
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button onclick="addToCart('${item.name}', ${item.price})">Add</button>
        `;

        menu.appendChild(div);
    });

} catch (error) {
    console.error("Error loading JSON:", error);
}
```

}

loadMenu();

function addToCart(name, price) {
cart.push({name, price});
total += price;

```
let cartList = document.getElementById("cart");
let li = document.createElement("li");
li.textContent = `${name} - ₹${price}`;
cartList.appendChild(li);

document.getElementById("total").textContent = "Total: ₹" + total;
```

}

function placeOrder() {
if(cart.length === 0) {
alert("Cart is empty!");
} else {
alert("Order placed successfully!");
location.reload();
}
}
