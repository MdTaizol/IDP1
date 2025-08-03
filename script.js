// Data for products
const products = [
    { id: 1, name: 'Interactive Dog Toy', price: 15.99, image: 'dog-toy.jpg' },
    { id: 2, name: 'Premium Dog Food', price: 30.99, image: 'dog-food.jpg' },
    { id: 3, name: 'Stylish Dog Collar', price: 12.99, image: 'dog-collar.jpg' },
    { id: 4, name: 'Cozy Dog Bed', price: 49.99, image: 'dog-bed.jpg' }
];

// Cart to store the added products
let cart = [];

// Elements
const cartButton = document.querySelector("#cart a"); // Cart icon/link
const cartSection = document.querySelector("#cart"); // Cart section
const cartItemsContainer = document.querySelector(".cart-items"); // Container to hold cart items
const cartSummary = document.querySelector(".cart-summary p"); // Cart summary for total price

// Function to update the cart UI
function updateCart() {
    // Clear cart items
    cartItemsContainer.innerHTML = "";

    // If the cart is empty, show a message
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
        cartSummary.textContent = "Total: $0.00";
        cartButton.textContent = "Cart (0)";
        return;
    }

    // Update cart items
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div>
                <p><strong>${item.name}</strong></p>
                <p>Price: $${item.price.toFixed(2)}</p>
                <button class="remove-item" data-id="${item.id}">Remove</button>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    // Update total price
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartSummary.textContent = `Total: $${total.toFixed(2)}`;

    // Update cart button text with the number of items
    cartButton.textContent = `Cart (${cart.length})`;

    // Add event listeners for remove buttons
    const removeButtons = document.querySelectorAll(".remove-item");
    removeButtons.forEach(button => {
        button.addEventListener("click", removeFromCart);
    });
}

// Function to add a product to the cart
function addToCart(event) {
    // Get product id from button's data attribute
    const productId = parseInt(event.target.dataset.productId);

    // Find the product by id
    const product = products.find(item => item.id === productId);

    // Add product to cart
    cart.push(product);

    // Update cart UI
    updateCart();
}

// Function to remove a product from the cart
function removeFromCart(event) {
    const productId = parseInt(event.target.dataset.id);

    // Remove the product from the cart array
    cart = cart.filter(item => item.id !== productId);

    // Update cart UI
    updateCart();
}

// Function to toggle cart visibility
function toggleCart() {
    cartSection.classList.toggle("visible");
}

// Add event listener to cart link
cartButton.addEventListener("click", toggleCart);

// Adding products to the page
document.addEventListener("DOMContentLoaded", () => {
    const productContainer = document.querySelector(".products");

    // Create HTML for each product and append it to the product container
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.classList.add('product');
        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Price: $${product.price.toFixed(2)}</p>
            <button class="add-to-cart" data-product-id="${product.id}">Add to Cart</button>
        `;
        productContainer.appendChild(productDiv);

        // Add event listener to the "Add to Cart" button
        const addToCartButton = productDiv.querySelector(".add-to-cart");
        addToCartButton.addEventListener("click", addToCart);
    });
});
