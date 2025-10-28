document.addEventListener('DOMContentLoaded', function() {
    // Initialize all account page functionality
    initAccountPage();
});

function initAccountPage() {
    // Display user account information
    displayAccountInfo();
    
    // Display order history
    displayOrders();
    
    // Display favorites list
    displayFavoritesTable();
    
    // Setup form event listeners
    setupAccountForm();
    
    // Update cart and favorites counters
    updateCounters();
}

// ==================== ACCOUNT INFORMATION ====================
function displayAccountInfo() {
    const user = JSON.parse(localStorage.getItem('currentUser')) || {
        firstName: 'User',
        lastName: '',
        email: '',
        address: '',
        profileImage: '../imgs/account.jpg'
    };
    
    // Populate form fields with user data
    document.getElementById('firstName').value = user.firstName;
    document.getElementById('lastName').value = user.lastName;
    document.getElementById('email').value = user.email;
    document.getElementById('address').value = user.address;
    
    // Set profile image
    const accountImg = document.querySelector('.account-img img');
    accountImg.src = user.profileImage || '../imgs/account.jpg';
}

// ==================== ORDER HISTORY ====================
function displayOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const ordersSection = document.querySelector('.orbers p');
    
    if (orders.length === 0) {
        ordersSection.innerHTML = "You haven't placed any orders yet";
        return;
    }
    
    // Sort orders by date (newest first)
    orders.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    let ordersHTML = '<div class="orders-list">';
    orders.forEach(order => {
        ordersHTML += `
            <div class="order-item mb-3 p-3 border-bottom">
                <div class="d-flex justify-content-between">
                    <span><strong>Order #${order.id}</strong></span>
                    <span>${formatOrderDate(order.date)}</span>
                </div>
                <div class="d-flex justify-content-between mt-2">
                    <span>${order.items.length} item(s)</span>
                    <span><strong>Total: $${order.total.toFixed(2)}</strong></span>
                </div>
                <div class="mt-2">
                    <span class="badge ${getStatusBadgeClass(order.status)}">
                        ${order.status}
                    </span>
                </div>
                <button class="btn btn-sm btn-outline-primary mt-2 view-order-details" 
                        data-order-id="${order.id}">
                    View Details
                </button>
            </div>
        `;
    });
    ordersHTML += '</div>';
    ordersSection.innerHTML = ordersHTML;
    
    // Add click event for order details buttons
    document.querySelectorAll('.view-order-details').forEach(btn => {
        btn.addEventListener('click', function() {
            const orderId = this.getAttribute('data-order-id');
            showOrderDetails(orderId);
        });
    });
}

// ==================== FAVORITES MANAGEMENT ====================
function displayFavoritesTable() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const tableBody = document.getElementById('favouriteTableBody');
    
    tableBody.innerHTML = '';
    
    if (favorites.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="3" class="text-center py-4">
                    Your favorites list is empty
                </td>
            </tr>
        `;
        return;
    }
    
    favorites.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="d-flex align-items-center">
                <img src="${item.image || '../imgs/default-product.jpg'}" 
                     alt="${item.name}" 
                     class="img-thumbnail me-2" 
                     style="width: 60px; height: 60px; object-fit: cover;">
                ${item.name}
            </td>
            <td>
                <button class="btn btn-sm btn-success add-to-cart-from-fav" 
                        data-id="${item.id}"
                        data-name="${item.name}"
                        data-price="${item.price}"
                        data-image="${item.image}">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </td>
            <td>
                <button class="btn btn-sm btn-danger remove-favorite" 
                        data-id="${item.id}">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </td>
        `;
        tableBody.appendChild(tr);
    });
    
    // Setup event listeners for favorites table
    setupFavoritesTableEvents();
}

// ==================== ACCOUNT FORM SETUP ====================
function setupAccountForm() {
    const form = document.querySelector('.account-form form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate email format
        const email = document.getElementById('email').value;
        if (email && !validateEmail(email)) {
            showAlert('Error', 'Please enter a valid email address', 'error');
            return;
        }
        
        // Save user data
        const user = {
            firstName: document.getElementById('firstName').value.trim(),
            lastName: document.getElementById('lastName').value.trim(),
            email: email.trim(),
            address: document.getElementById('address').value.trim(),
            profileImage: document.querySelector('.account-img img').src
        };
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        showAlert('Success', 'Your account information has been updated', 'success');
    });
    
    // Profile image upload functionality
    const profileImg = document.querySelector('.account-img img');
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';
    
    profileImg.addEventListener('click', function() {
        fileInput.click();
    });
    
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) { // 2MB limit
                showAlert('Error', 'Image size should be less than 2MB', 'error');
                return;
            }
            
            const reader = new FileReader();
            reader.onload = function(event) {
                profileImg.src = event.target.result;
                
                // Update in localStorage
                const user = JSON.parse(localStorage.getItem('currentUser')) || {};
                user.profileImage = event.target.result;
                localStorage.setItem('currentUser', JSON.stringify(user));
            };
            reader.readAsDataURL(file);
        }
    });
}

// ==================== HELPER FUNCTIONS ====================
function setupFavoritesTableEvents() {
    const tableBody = document.getElementById('favouriteTableBody');
    
    tableBody.addEventListener('click', function(e) {
        // Handle remove from favorites
        if (e.target.closest('.remove-favorite')) {
            const button = e.target.closest('.remove-favorite');
            const productId = button.getAttribute('data-id');
            removeFromFavorites(productId);
        }
        
        // Handle add to cart from favorites
        if (e.target.closest('.add-to-cart-from-fav')) {
            const button = e.target.closest('.add-to-cart-from-fav');
            const product = {
                id: button.getAttribute('data-id'),
                name: button.getAttribute('data-name'),
                price: button.getAttribute('data-price'),
                image: button.getAttribute('data-image'),
                quantity: 1
            };
            addToCart(product);
        }
    });
}

function removeFromFavorites(productId) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    favorites = favorites.filter(item => item.id !== productId);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    
    // Refresh display
    displayFavoritesTable();
    updateCounters();
    
    showAlert('Removed', 'Item removed from favorites', 'success');
}

function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already exists in cart
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(product);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCounters();
    
    showAlert('Added to Cart', `${product.name} has been added to your cart`, 'success');
}

function showOrderDetails(orderId) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const order = orders.find(o => o.id === orderId);
    
    if (!order) {
        showAlert('Error', 'Order not found', 'error');
        return;
    }
    
    let itemsHTML = '';
    order.items.forEach(item => {
        const price = parseFloat(item.price.replace(/[^0-9.]/g, '')) || 0;
        itemsHTML += `
            <div class="d-flex justify-content-between mb-2">
                <span>${item.name} x ${item.quantity || 1}</span>
                <span>$${(price * (item.quantity || 1)).toFixed(2)}</span>
            </div>
        `;
    });
    
    Swal.fire({
        title: `Order #${order.id}`,
        html: `
            <div class="text-start">
                <p><strong>Date:</strong> ${formatOrderDate(order.date, true)}</p>
                <p><strong>Status:</strong> <span class="badge ${getStatusBadgeClass(order.status)}">${order.status}</span></p>
                <hr>
                <h6>Items:</h6>
                ${itemsHTML}
                <hr>
                <div class="d-flex justify-content-between fw-bold">
                    <span>Total:</span>
                    <span>$${order.total.toFixed(2)}</span>
                </div>
            </div>
        `,
        confirmButtonText: 'Close',
        width: '600px'
    });
}

function updateCounters() {
    // Update cart counter
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCounter = document.querySelector('.cart-counter');
    if (cartCounter) {
        const count = cart.reduce((total, item) => total + (item.quantity || 1), 0);
        cartCounter.textContent = count;
        cartCounter.style.display = count > 0 ? 'block' : 'none';
    }
    
    // Update favorites counter
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const favCounter = document.querySelector('.favorite-counter');
    if (favCounter) {
        favCounter.textContent = favorites.length;
        favCounter.style.display = favorites.length > 0 ? 'block' : 'none';
    }
}

// ==================== UTILITY FUNCTIONS ====================
function getStatusBadgeClass(status) {
    const statusMap = {
        'completed': 'bg-success',
        'processing': 'bg-warning',
        'shipped': 'bg-info',
        'cancelled': 'bg-danger',
        'refunded': 'bg-secondary'
    };
    return statusMap[status.toLowerCase()] || 'bg-warning';
}

function formatOrderDate(dateString, includeTime = false) {
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        ...(includeTime && { hour: '2-digit', minute: '2-digit' })
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showAlert(title, text, icon) {
    Swal.fire({
        title: title,
        text: text,
        icon: icon,
        timer: 2000,
        showConfirmButton: false
    });
}