let cart = 0;

function addToCart(product, price) {
  cart++;
  document.getElementById("cartCount").innerText = cart;
  alert(product + " added to cart (₹" + price + ")");
}