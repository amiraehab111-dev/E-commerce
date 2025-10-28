document.addEventListener('DOMContentLoaded', () => {
    const favoritesContainer = document.getElementById('favorites-container');
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const favoriteCounter = document.querySelector('.favorite-counter');

    function displayFavorites() {
        favoritesContainer.innerHTML = '';

        if (favorites.length === 0) {
            favoritesContainer.innerHTML = `
                <div class="col-12 text-center py-5">
                    <h3 class="text-muted">Your favorites list is empty</h3>
                    <a href="./products.html" class="btn text-white btn-bg mt-3">Browse Products</a>
                </div>
            `;
            return;
        }

        favorites.forEach(product => {
            const col = document.createElement('div');
            col.className = 'col-md-4 mb-4';
            
            col.innerHTML = `
                <div class="card h-100 mt-5">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: contain;">
                    <div class="card-body">
                        <h5 class="card-title fs-4">${product.name}</h5>
                        <p class="card-text">${product.price}</p>
                    </div>
                    <div class="card-footer bg-white d-flex justify-content-between">
                        <button class="btn btn-outline-danger remove-favorite" data-product-id="${product.id}">
                            <i class="fa fa-trash"></i> Remove
                        </button>
                        <button class="btn btn-bg text-white add-to-cart" 
                                data-product-id="${product.id}"
                                data-product-name="${product.name}"
                                data-product-price="${product.price}"
                                data-product-image="${product.image}">
                            <i class="fa fa-shopping-cart"></i> Add to Cart
                        </button>
                    </div>
                </div>
            `;
            
            favoritesContainer.appendChild(col);
        });
    }

    displayFavorites();

    
    favoritesContainer.addEventListener('click', (e) => {
        
        if (e.target.closest('.remove-favorite')) {
            const btn = e.target.closest('.remove-favorite');
            const productId = btn.getAttribute('data-product-id');
            
            const updatedFavorites = favorites.filter(item => item.id !== productId);
            localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
            location.reload();
        }
        
        
        if (e.target.closest('.add-to-cart')) {
            e.preventDefault();
            const btn = e.target.closest('.add-to-cart');
            
            const product = {
                id: btn.getAttribute('data-product-id'),
                name: btn.getAttribute('data-product-name'),
                price: btn.getAttribute('data-product-price'),
                image: btn.getAttribute('data-product-image'),
                quantity: 1
            };
            
            
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            
            
            const existingItem = cart.find(item => item.id === product.id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push(product);
            }
            
            
            localStorage.setItem('cart', JSON.stringify(cart));
            
            
            updateCartCounter();
            
            
            alert(`${product.name} added!`);
        }
    });

    
    function updateCartCounter() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((total, item) => total + (item.quantity || 1), 0);
        
        const counter = document.querySelector('.cart-counter');
        if (counter) {
            counter.textContent = totalItems;
            counter.style.display = totalItems > 0 ? 'block' : 'none';
        }
    }

    
    function updateFavoriteCounter() {
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        const counter = document.querySelector('.favorite-counter');
        
        if (favorites.length > 0) {
            counter.textContent = favorites.length;
            counter.style.display = 'block';
        } else {
            counter.style.display = 'none';
        }
    }

    
    updateCartCounter();
    updateFavoriteCounter();
});