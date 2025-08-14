// Example of existing users (you should already have this somewhere in your code)
const users = [
    { username: "admin", password: "admin123", role: "admin" },
    { username: "customer", password: "customer123", role: "customer" }
];

// Function to handle login
function login() {
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    const role = document.getElementById('user-role').value; // Get selected role

    // Get additional registered users from localStorage
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];

    // Combine default users with registered users
    const allUsers = [...users, ...registeredUsers];

    // Check if user exists
    const user = allUsers.find(user => user.username === username && user.password === password && user.role === role);

    if (user) {
        alert(`Logged in as ${role}`);
        if (role === 'admin') {
            window.location.href = 'admin.html'; // Redirect to admin page
        } else {
            window.location.href = 'menu.html'; // Redirect to customer page
        }
    } else {
        alert('Invalid credentials. Please try again.');
    }
}

// Function to handle user registration
function register() {
    const username = document.getElementById('register-username').value;
    const password = document.getElementById('register-password').value;

    // Validate if both fields are filled
    if (username === "" || password === "") {
        alert('Please fill in both fields.');
        return;
    }

    // Get the registered users from localStorage or initialize with an empty array
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];

    // Check if the username already exists among registered users or predefined users
    const userExists = registeredUsers.some(user => user.username === username) ||
                       users.some(user => user.username === username);

    if (userExists) {
        alert('Username already exists. Please choose a different one.');
    } else {
        // Add the new user with a default role of 'customer'
        registeredUsers.push({ username, password, role: 'customer' });

        // Save updated users back to localStorage
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));

        alert('Registration successful! You can now log in.');
        // Optionally, clear the input fields
        document.getElementById('register-username').value = '';
        document.getElementById('register-password').value = '';
    }
}

// Example menu items
const menu = [
    { id: 1, name: "Burger", description: "A delicious beef burger with cheese and lettuce.", price: 120, image: "images/burger.jpg" },
    { id: 2, name: "Pasta", description: "Creamy Alfredo pasta with chicken and parmesan.", price: 200, image: "images/pasta.jpg" },
    { id: 3, name: "Pizza", description: "Pepperoni pizza with extra cheese.", price: 190, image: "images/pizza.jpg" },
    { id: 4, name: "Salad", description: "Fresh garden salad with vinaigrette dressing.", price: 150, image: "images/salad.jpg" },
    { id: 5, name: "Fries", description: "Crispy golden fries with a side of ketchup.", price: 160, image: "images/fries.jpg" },
    { id: 6, name: "Chocolate Milkshake", description: "Rich and creamy chocolate milkshake topped with whipped cream.", price: 120, image: "images/chocolatemilkshake.jpg" },
    { id: 7, name: "Vanilla Ice Cream", description: "Classic vanilla ice cream with a smooth and creamy texture.", price: 50, image: "images/vanillaicream.jpg" },
    { id: 8, name: "Fresh Orange Juice", description: "Freshly squeezed orange juice with no added sugar.", price: 50, image: "images/orangejuice.jpg" },
    { id: 9, name: "Chocolate Brownie", description: "Warm chocolate brownie served with a scoop of vanilla ice cream.", price: 90, image: "images/brownie.jpg" },
    { id: 10, name: "Strawberry Milkshake", description: "Refreshing strawberry milkshake made with real strawberries.", price: 120, image: "images/strawberrymilkshake.jpg" },
    { id: 11, name: "Lemonade", description: "Chilled lemonade with a hint of mint.", price: 25, image: "images/lemonade.jpg" },
    { id: 12, name: "Apple Juice", description: "Pure apple juice, perfect for a refreshing break.", price: 45, image: "images/applejuice.jpg" }
];

// Load the menu items when the page is loaded
document.addEventListener('DOMContentLoaded', loadMenu);

// Store cart items
const cart = [];

// Function to load menu and populate items for customers
function loadMenu() {
    const menuList = document.querySelector('.menu-list');

    menu.forEach(item => {
        // Create menu item card
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item col-md-4 mb-4';
        menuItem.innerHTML = `
            <div class="card">
                <img src="${item.image}" alt="${item.name}" class="card-img-top" />
                <div class="card-body">
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-text">${item.description}</p>
                    <p class="card-text">Price: ₹${item.price}</p>
                    <div class="quantity-controls" id="controls-${item.id}">
                        <button class="btn btn-brown" onclick="decreaseQuantity(${item.id})">-</button>
                        <span id="quantity-${item.id}" class="mx-2">1</span>
                        <button class="btn btn-brown" onclick="increaseQuantity(${item.id})">+</button>
                    </div>
                    <button id="add-to-cart-${item.id}" class="btn btn-brown mt-2" onclick="addToCart(${item.id})">Add to Cart</button>
                </div>
            </div>
        `;

        menuList.appendChild(menuItem);
    });
}

// Function to increase quantity
function increaseQuantity(itemId) {
    const quantityElement = document.getElementById(`quantity-${itemId}`);
    let quantity = parseInt(quantityElement.textContent);
    quantityElement.textContent = quantity + 1;
}

// Function to decrease quantity
function decreaseQuantity(itemId) {
    const quantityElement = document.getElementById(`quantity-${itemId}`);
    let quantity = parseInt(quantityElement.textContent);
    if (quantity > 1) {
        quantityElement.textContent = quantity - 1;
    }
}

// Function to add item to cart
function addToCart(itemId) {
    const item = menu.find(m => m.id === itemId);
    const quantity = parseInt(document.getElementById(`quantity-${itemId}`).textContent);

    // Check if item is already in the cart
    const existingItem = cart.find(cartItem => cartItem.id === itemId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...item, quantity });
    }

    updateCartUI();
}

// Function to update cart UI
function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    cartItemsContainer.innerHTML = '';

    cart.forEach(cartItem => {
        const listItem = document.createElement('li');
        listItem.className = 'list-group-item d-flex justify-content-between align-items-center';
        listItem.innerHTML = `
            ${cartItem.name} - ₹${cartItem.price} x ${cartItem.quantity}
            <button class="btn btn-brown btn-sm" onclick="removeFromCart(${cartItem.id})">Remove</button>
        `;

        cartItemsContainer.appendChild(listItem);
    });
}

// Function to remove item from cart
function removeFromCart(itemId) {
    const index = cart.findIndex(cartItem => cartItem.id === itemId);
    if (index !== -1) {
        cart.splice(index, 1);
    }
    updateCartUI();
}

// Function to handle checkout
function checkout() {
    const orderDetails = cart.map(item => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity
    }));
    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    localStorage.setItem('orderDetails', JSON.stringify(orderDetails));
    localStorage.setItem('totalBill', `₹${total}`);

    // Redirect to the order summary page
    window.location.href = 'order_summary.html';
}

// Admin-specific code
let adminMenuItems = []; // To store menu items for the admin page

function loadAdminMenu() {
    const menuList = document.querySelector('.menu-list');

    adminMenuItems.forEach(item => {
        // Create menu item card
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item col-md-4 mb-4';
        menuItem.innerHTML = `
            <div class="card">
                <img src="${item.image}" alt="${item.name}" class="card-img-top" />
                <div class="card-body">
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-text">${item.description}</p>
                    <p class="card-text">Price: ₹${item.price}</p>
                    <button class="btn btn-brown" onclick="editMenuItem(${item.id})">Edit</button>
                    <button class="btn btn-brown" onclick="deleteMenuItem(${item.id})">Delete</button>
                </div>
            </div>
        `;

        menuList.appendChild(menuItem);
    });
}
