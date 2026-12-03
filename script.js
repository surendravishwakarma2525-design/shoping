
// Product Data
const products = [
    {
        id: 1,
        name: "Stylish T-Shirt",
        category: "Fashion",
        price: 499,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 2,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "Shoes",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Smart Watch",
        category: "Electronics",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 5,
        name: "Fashion Backpack",
        category: "Accessories",
        price: 899,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 6,
        name: "Sunglasses",
        category: "Accessories",
        price: 599,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 7,
        name: "Casual Jacket",
        category: "Fashion",
        price: 1799,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
    },
    {
        id: 8,
        name: "Sports Shoes",
        category: "Shoes",
        price: 1299,
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500"
    }
];

let cart = [];

// Display Products
function displayProducts(items) {
    const container = document.getElementById("productContainer");

    container.innerHTML = "";

    if (items.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.category}</p>
                    <div class="price">₹${product.price}</div>
                    <button class="add-btn"
                        onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i>
                        Add To Cart
                    </button>
                </div>
            </div>
        `;
    });
}

// Add to Cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
    alert(product.name + " added to cart!");
}

// Update Cart
function updateCart() {
    const count = cart.reduce((sum, item) =>
        sum + item.quantity, 0);

    document.getElementById("cartCount").innerText = count;

    let total = 0;
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach(item => {
        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>
                <button onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </div>
        `;
    });

    document.getElementById("total").innerText =
        "Total: ₹" + total;
}

// Remove Product
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Show Cart
function showCart() {
    document.getElementById("cartModal").style.display = "flex";
    updateCart();
}

// Close Cart
function closeCart() {
    document.getElementById("cartModal").style.display = "none";
}

// Filter Category
function filterCategory(category) {
    if (category === "All") {
        displayProducts(products);
    } else {
        const filtered = products.filter(
            p => p.category === category
        );
        displayProducts(filtered);
    }
}

// Search Products
function searchProducts() {
    const value = document.getElementById("searchInput")
        .value.toLowerCase();

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(value) ||
        p.category.toLowerCase().includes(value)
    );

    displayProducts(filtered);
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping with ShopEasy!");

    cart = [];
    updateCart();
    closeCart();
}

// Initial Display
displayProducts(products);
