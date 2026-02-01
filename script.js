const bar=document.getElementById('bar')
const close=document.getElementById('close')
const nav=document.getElementById('navbar')
if(bar){
    bar.addEventListener('click',()=>{
        nav.classList.add('active')
    })
}
if(close){
    close.addEventListener('click',()=>{
        nav.classList.remove('active')
    })
}

function addToCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    name: "Men T-Shirt",
    price: "$139",
    qty: 1,
    image: "images/products/n1.jpg"
  });

  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "cart.html";
}
