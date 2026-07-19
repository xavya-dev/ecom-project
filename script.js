// 1. Namma dukanadalli iro products list
const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Keyboard", price: 1000 }
];

// 2. IMPORTANT CHANGE: Browser nalli save aagiro hale data idya antha check madtivi
// Idre adanna load madtivi, illandre empty array [] start madtivi
let cart = JSON.parse(localStorage.getItem("myCart")) || [];

// 3. Products na screen mele thoriso function
function showProducts() {
    let list = document.getElementById("product-list");
    products.forEach(product => {
        list.innerHTML += `
            <div style="margin-bottom: 15px; padding: 10px; border: 1px solid black; width: 200px;">
                <h4>${product.name}</h4>
                <p>Price: ₹${product.price}</p>
                <button onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
    });
}

// 4. HOSA FUNCTION: Cart details na screen mele update madoke ondu separate function
function updateCartUI() {
    document.getElementById("cart-count").innerText = cart.length;
    
    let total = 0;
    let cartHTML = "";
    
    if (cart.length === 0) {
        cartHTML = "<p>Cart empty ide</p>";
    } else {
        cart.forEach(cartItem => {
            cartHTML += `<p>✅ ${cartItem.name} (₹${cartItem.price})</p>`;
            total += cartItem.price;
        });
    }
    
    document.getElementById("cart-items").innerHTML = cartHTML;
    document.getElementById("cart-total").innerText = total;
}

// 5. "Add to Cart" Button click madidaga run aago function
function addToCart(id) {
    let item = products.find(p => p.id === id);
    cart.push(item);
    
    // IMPORTANT CHANGE: Cart ge item add aada koodale adanna Browser nalli save madtivi!
    localStorage.setItem("myCart", JSON.stringify(cart));
    
    // Screen update madoke mele iro function call madtivi
    updateCartUI();
}

// 6. File run aadaga start mado functions
showProducts();
updateCartUI(); // Page refresh aadaga save aagiro cart thorsoke idu help madutte
// 7. Cart na completely empty mado function
function clearCart() {
    cart = []; // Array na khali madtidivi
    localStorage.removeItem("myCart"); // Browser memory inda delete madtidivi
    updateCartUI(); // Screen na update madtidivi
}