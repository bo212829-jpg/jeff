let total = 0;
let cartItems = document.getElementById("cart-items");
let totalDisplay = document.getElementById("total");

function addToCart(item, price){
    let li = document.createElement("li");
    li.textContent = `${item} - Ksh ${price}`;
    cartItems.appendChild(li);

    total += price;
    totalDisplay.textContent = total;
}

function scrollToMenu(){
    document.getElementById("menu").scrollIntoView({
        behavior:"smooth"
    });
}