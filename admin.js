// Load menu items from localStorage or use default items if none are stored
let adminMenuItems = JSON.parse(localStorage.getItem('adminMenuItems')) || [
    {
        id: 1,
        name: "Burger",
        description: "A delicious beef burger with cheese and lettuce.",
        price: 120,
        image: "images/burger.jpg"
    },
    {
        id: 2,
        name: "Pasta",
        description: "Creamy Alfredo pasta with chicken and parmesan.",
        price: 200,
        image: "images/pasta.jpg"
    },
    {
        id: 3,
        name: "Pizza",
        description: "Pepperoni pizza with extra cheese.",
        price: 190,
        image: "images/pizza.jpg"
    },
    {
        id: 4,
        name: "Salad",
        description: "Fresh garden salad with vinaigrette dressing.",
        price: 150,
        image: "images/salad.jpg"
    },
    {
        id: 5,
        name: "Fries",
        description: "Crispy golden fries with a side of ketchup.",
        price: 160,
        image: "images/fries.jpg"
    },
    {
        id: 6,
        name: "Chocolate Milkshake",
        description: "Rich and creamy chocolate milkshake topped with whipped cream.",
        price: 120,
        image: "images/chocolatemilkshake.jpg"
    },
    {
        id: 7,
        name: "Vanilla Ice Cream",
        description: "Classic vanilla ice cream with a smooth and creamy texture.",
        price: 50,
        image: "images/vanillaicream.jpg"
    },
    {
        id: 8,
        name: "Fresh Orange Juice",
        description: "Freshly squeezed orange juice with no added sugar.",
        price: 50,
        image: "images/orangejuice.jpg"
    },
    {
        id: 9,
        name: "Chocolate Brownie",
        description: "Warm chocolate brownie served with a scoop of vanilla ice cream.",
        price: 90,
        image: "images/brownie.jpg"
    },
    {
        id: 10,
        name: "Strawberry Milkshake",
        description: "Refreshing strawberry milkshake made with real strawberries.",
        price: 120,
        image: "images/strawberrymilkshake.jpg"
    },
    {
        id: 11,
        name: "Lemonade",
        description: "Chilled lemonade with a hint of mint.",
        price: 25,
        image: "images/lemonade.jpg"
    },
    {
        id: 12,
        name: "Apple Juice",
        description: "Pure apple juice, perfect for a refreshing break.",
        price: 45,
        image: "images/applejuice.jpg"
    }
];

// Save the menu to localStorage
function saveMenu() {
    localStorage.setItem('adminMenuItems', JSON.stringify(adminMenuItems));
}

// Load the admin menu items
function loadAdminMenu() {
    const menuList = document.querySelector('.menu-list');
    menuList.innerHTML = ''; // Clear existing items before loading new ones

    adminMenuItems.forEach((item, index) => {
        // Create menu item card
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item'; // Already defined styles for menu items
        menuItem.innerHTML = `
            <div class="card">
                <img src="${item.image}" alt="${item.name}" class="card-img-top" />
                <div class="card-body">
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-text">${item.description}</p> <!-- Display the description -->
                    <p class="card-text">Price: ₹${item.price}</p>
                    <button class="btn btn-custom" onclick="removeMenuItem(${index})">Remove</button>
                </div>
            </div>
        `;
        menuList.appendChild(menuItem);
    });
}

// Function to add an item
function addMenuItem() {
    const itemName = document.getElementById('item-name').value;
    const itemPrice = parseFloat(document.getElementById('item-price').value);
    const itemDescription = document.getElementById('item-description').value; // Get description from the input
    const itemImage = document.getElementById('item-image').files[0];
    
    // Validate input
    if (!itemName || isNaN(itemPrice) || !itemDescription || !itemImage) {
        alert("Please fill out all fields correctly.");
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const newItem = {
            id: adminMenuItems.length + 1, // New ID for the item
            name: itemName,
            description: itemDescription, // Use the provided description
            price: itemPrice,
            image: e.target.result // Use base64 image data
        };
        
        // Add new item to the menu array
        adminMenuItems.push(newItem);
        saveMenu(); // Save the updated menu to localStorage
        loadAdminMenu(); // Reload the menu to reflect the changes

        alert("Item added successfully!"); // Alert on successful addition

        // Clear the form fields
        document.getElementById('add-menu-form').reset();
    };
    reader.readAsDataURL(itemImage); // Read image file as base64
}

// Function to remove an item
function removeMenuItem(index) {
    // Remove the item from the array
    adminMenuItems.splice(index, 1);
    saveMenu(); // Save the updated menu to localStorage
    loadAdminMenu(); // Reload the menu to reflect the changes
}

// Call the function to load menu items when the page loads
document.addEventListener('DOMContentLoaded', loadAdminMenu);
