let cartCount = 0;
let totalAmount = 0;

function addToCart(price) {
  cartCount++;
  totalAmount += price;

  document.getElementById("cartCount").innerText = cartCount;
  document.getElementById("total").innerText = totalAmount;
}
