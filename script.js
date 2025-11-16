
const products = [
    { id: 1, name: "Wireless Headphones", price: 999, img: "images/headphone.png" },
    { id: 2, name: "Smart Watch", price: 1499, img: "images/watch.png" },
    { id: 3, name: "Bluetooth Speaker", price: 799, img: "images/speaker.png" }
];


const productList = document.getElementById("product-list");

products.forEach(product => {
    productList.innerHTML += `
        <div class="card">
            <img src="${product.img}" alt="">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `;
});


let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();

function addToCart(id) {
    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ id, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById("cart-count").textContent = count;
}
