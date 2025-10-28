document.addEventListener('DOMContentLoaded', () => {
    // 1. Check if products container exists
    const productsContainer = document.getElementById('productsContainer');
    if (!productsContainer) {
        if (!document.getElementById('cart-table-body') || !document.getElementById('total-price')) return;
       
    }

    // 2. Products data array
    const productsData = [
        {
            "id": "product-1",
"name": "UrbanLiving",
"model": "RetroRelax 2025",
"type": "Soft polyester blend fabric, solid wood legs",
"price": "$34.99",
"image": "../imgs/product-1.png",
"categories": "Living Room"
},
{
"id": "product-2",
"name": "UrbanLiving",
"model": "RetroRelax 2025",
"type": "Soft polyester blend fabric, solid wood legs",
"price": "$39.99",
"image": "../imgs/product-2.png",
"categories": "Living Room"
},
{
"id": "product-3",
"name": "UrbanLiving",
"model": "RetroRelax 2025",
"type": "Soft polyester blend fabric, solid wood legs",
"price": "$49.99",
"image": "../imgs/product-3.png",
"categories": "Living Room"
},
{
"id": "product-4",
"name": "UrbanLiving",
"model": "RetroRelax 2025",
"type": "Soft polyester blend fabric, solid wood legs",
"price": "$349.99",
"image": "../imgs/sofa.png",
"categories": "Living Room"
},
{
"id": "product-5",
"name": "Modern Deep Green Velvet Sofa",
"model": " LuxeComfort 3-Seater 2025",
"type": "3-Seater Sofa",
"price": "$799.99",
"image": "../imgs/couch.png",
"categories": "Living Room"
},
{
"id": "product-6",
"name": "Luxe Curve Modular",
"model": "LuxeComfort 3-Seater 2025",
"type": "Sofa Set",
"price": "$4,200",
"image": "../imgs/product-5.jpg",
"categories": "Living Room"
},
{
"id": "product-7",
"name": "Mirage Wave Center Table",
"model": "LuxeComfort 2025",
"type": "modern table",
"price": "$4,800",
"image": "../imgs/product-8.jpg",
"categories": "Living Room"
},
{
"id": "product-8",
"name": "Nova Radiance Starburst Chandelier",
"model": "LuxeComfort 2025",
"type": "Chandelier",
"price": "$3,750",
"image": "../imgs/product-11.jpg",
"categories": "Bed Room"
},
{
"id": "product-9",
"name": "Luxury Modern Upholstered King Bed Set",
"model": "LuxeComfort 2025",
"type": "Frame: Solid wood and reinforced steel",
"price": "$1,799.99",
"image": "../imgs/product-12.jpg",
"categories": "Bed Room"
},
{
"id": "product-10",
"name": "Luxury Modern Upholstered King Bed Set",
"model": "LuxeComfort 2025",
"type": "Frame: Solid wood and modern living ",
"price": "$1,799.99",
"image": "../imgs/product-10.jpg",
"categories": "Living Room"
},
{
"id": "product-11",
"name": "Luxury Home Office / Study",
"model": "ALX-2305-WD",
"type": "Desk (c)",
"price": "$50,200 USD",
"image": "../imgs/product-4.jpg",
"categories": "Office Room"
},
{
"id": "product-12",
"name": "Luxury Home Office / Study",
"model": "ALX-2305-WD",
"type": "Desk (c)",
"price": "$50,200 USD",
"image": "../imgs/product-22.jpg",
"categories": "Office Room"
},
{
"id": "product-13",
"name": "Luxury Home Office / Study",
"model": "ALX-2305-WD",
"type": "Desk (c)",
"price": "$50,200 USD",
"image": "../imgs/product-23.jpg",
"categories": "Office Room"
},
{
"id": "product-14",
"name": "Luxury Home Office / Study",
"model": "ALX-2305-WD",
"type": "Desk (c)",
"price": "$50,200 USD",
"image": "../imgs/product-24.jpg",
"categories": "Office Room"
},
{
"id": "product-15",
"name": "Nova Radiance Starburst Chandelier",
"model": "LuxeComfort 2025",
"type": "Chandelier",
"price": "$3,750",
"image": "../imgs/product-14.jpg",
"categories": "Bed Room"
},
{
"id": "product-16",
"name": "UrbanLiving",
"model": "RetroRelax 2025",
"type": "Soft polyester blend fabric, solid wood legs",
"price": "$349.99",
"image": "../imgs/product-15.png",
"categories": "Living Room"
},
{
"id": "product-17",
"name": "Empire",
"model": "Dining Table",
"type": "Rectangularular Dining Table",
"price": "$41.000",
"image": "../imgs/product-6.jpg",
"categories": "Dining Room"
},
{
"id": "product-18",
"name": "Empire",
"model": "Dining Table",
"type": "Rectangular Dining Table",
"price": "$41.000",
"image": "../imgs/product-16.jpg",
"categories": "Dining Room"
},
{
"id": "product-19",
"name": "Empire",
"model": "Dining Table",
"type": "Rectangular Dining Table",
"price": "$41.000",
"image": "../imgs/product-17.jpg",
"categories": "Dining Room"
},
{
"id": "product-20",
"name": "Empire",
"model": "Dining Table",
"type": "Rectangular Dining Table",
"price": "$41.000",
"image": "../imgs/product-18.jpg",
"categories": "Dining Room"
},
{
"id": "product-21",
"name": "Empire",
"model": "Dining Table",
"type": "Rectangular Dining Table",
"price": "$41.000",
"image": "../imgs/product-19.jpg",
"categories": "Dining Room"
},
{
"id": "product-22",
"name": "Empire",
"model": "Dining Table",
"type": "Rectangular Dining Table",
"price": "$41.000",
"image": "../imgs/product-20.jpg",
"categories": "Dining Room"
},
{
"id": "product-23",
"name": "Empire",
"model": "Dining Table",
"type": "Rectangular Dining Table",
"price": "$41.000",
"image": "../imgs/product-21.jpg",
"categories": "Dining Room"
},
{
"id": "product-24",
"name": "modern living",
"model": "LuxeComfort 2025",
"type": "modern living",
"price": "$21.000",
"image": "../imgs/product-9.jpg",
"categories": "Living Room"
},
{
"id": "product-25",
"name": "modern living",
"model": "ALX-2305-WD",
"type": "Desk (c)",
"price": "$20.000",
"image": "../imgs/product-7.jpg",
"categories": "Office Room"
},
        
        // ... (keep all your other product objects here)
    ];

    // 3. Helper function to get URL parameters
    function getQueryParam(name) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(name);
    }

    // 4. Filter products by category if specified
    const selectedCategory = getQueryParam('category');
    const filteredProducts = selectedCategory
        ? productsData.filter(product => 
            product.categories.toLowerCase() === selectedCategory.toLowerCase())
        : productsData;

    // 5. Function to create product card HTML
    function createProductCard(product) {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card', 'mb-4');

        // Product badge
        const badge = document.createElement('div');
        badge.classList.add('badge', 'bg-danger');
        badge.textContent = 'Hot';
        productCard.appendChild(badge);

        // Product image
        const productThumb = document.createElement('div');
        productThumb.classList.add('product-thumb', 'text-center', 'p-3');
        const image = document.createElement('img');
        image.src = product.image || '../imgs/default-product.png';
        image.alt = product.name;
        image.classList.add('img-fluid');
        image.style.maxHeight = '200px';
        productThumb.appendChild(image);
        productCard.appendChild(productThumb);

        // Product details
        const productDetails = document.createElement('div');
        productDetails.classList.add('product-details', 'p-3');
        
        const categorySpan = document.createElement('span');
        categorySpan.classList.add('product-category', 'text-muted', 'd-block');
        categorySpan.textContent = product.categories;
        
        const title = document.createElement('h4');
        title.classList.add('h5', 'mt-2');
        const titleLink = document.createElement('a');
        titleLink.href = '#';
        titleLink.textContent = product.name;
        title.appendChild(titleLink);
        
        const description = document.createElement('p');
        description.classList.add('text-muted', 'small');
        description.textContent = product.type;
        
        productDetails.appendChild(categorySpan);
        productDetails.appendChild(title);
        productDetails.appendChild(description);
        productCard.appendChild(productDetails);

        // Product price and actions
        const productFooter = document.createElement('div');
        productFooter.classList.add('product-footer', 'd-flex', 'justify-content-between', 'align-items-center', 'p-3');
        
        const priceDiv = document.createElement('div');
        priceDiv.classList.add('product-price', 'fw-bold');
        priceDiv.textContent = product.price;
        
        const actionsDiv = document.createElement('div');
        actionsDiv.classList.add('product-actions');
        
        const favoriteBtn = document.createElement('a');
        favoriteBtn.href = '#';
        favoriteBtn.classList.add('favorite-btn','mt-5','me-4' ,'text-danger','fs-3');
        favoriteBtn.setAttribute('data-product-id', product.id);
        favoriteBtn.innerHTML = '<i class="far fa-heart"></i>';
        
        const cartBtn = document.createElement('a');
        cartBtn.href = '#';
        cartBtn.classList.add('add-to-cart', 'btn', 'btn-sm', 'btn-bg','text-white','mb-3');
        cartBtn.setAttribute('data-product-id', product.id);
        cartBtn.innerHTML = '<i class="fas fa-cart-plus me-1"></i> Add';
        
        actionsDiv.appendChild(favoriteBtn);
        actionsDiv.appendChild(cartBtn);
        productFooter.appendChild(priceDiv);
        productFooter.appendChild(actionsDiv);
        productCard.appendChild(productFooter);

        return productCard;
    }

    // 6. Render all filtered products
    filteredProducts.forEach(product => {
        const card = createProductCard(product);
        productsContainer.appendChild(card);
    });

    // 7. Add to cart functionality
    document.addEventListener('click', function(e) {
        if (e.target.closest('.add-to-cart')) {
            e.preventDefault();
            const btn = e.target.closest('.add-to-cart');
            
            const productId = btn.getAttribute('data-product-id');
            const product = productsData.find(p => p.id === productId);
            
            if (!product) return;
            
            const cart = JSON.parse(localStorage.getItem('cart')) || [];
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                });
            }

            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            
            // Visual feedback
            btn.innerHTML = '<i class="fas fa-check me-1"></i> Added';
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-success');
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-cart-plus me-1"></i> Add';
                btn.classList.remove('btn-success');
                btn.classList.add('btn-primary');
            }, 2000);
        }
    });

    // 8. Favorite functionality
    document.addEventListener('click', (e) => {
        if (e.target.closest('.favorite-btn')) {
            e.preventDefault();
            const btn = e.target.closest('.favorite-btn');
            const icon = btn.querySelector('i');
            
            const productId = btn.getAttribute('data-product-id');
            const product = productsData.find(p => p.id === productId);
            
            if (!product) return;
            
            let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
            const existingIndex = favorites.findIndex(item => item.id === productId);
            
            if (existingIndex >= 0) {
                favorites.splice(existingIndex, 1);
                icon.classList.remove('fas', 'text-danger');
                icon.classList.add('far');
            } else {
                favorites.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image
                });
                icon.classList.remove('far');
                icon.classList.add('fas', 'text-danger');
            }
            
            localStorage.setItem('favorites', JSON.stringify(favorites));
            updateFavoriteCounter();
        }
    });

    // 9. Update cart counter
    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const count = cart.reduce((total, item) => total + (item.quantity || 1), 0);
        
        const counter = document.querySelector('.cart-counter');
        if (counter) {
            counter.textContent = count;
            counter.style.display = count > 0 ? 'block' : 'none';
        }
    }

    // 10. Update favorite counter
    function updateFavoriteCounter() {
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        const counter = document.querySelector('.favorite-counter');
        
        if (counter) {
            counter.textContent = favorites.length;
            counter.style.display = favorites.length > 0 ? 'block' : 'none';
        }
    }

    // Initialize counters
    updateCartCount();
    updateFavoriteCounter();

    // Initialize favorite buttons
    function initializeFavoriteButtons() {
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        document.querySelectorAll('.favorite-btn').forEach(btn => {
            const productId = btn.getAttribute('data-product-id');
            const icon = btn.querySelector('i');
            
            if (favorites.some(item => item.id === productId)) {
                icon.classList.remove('far');
                icon.classList.add('fas', 'text-danger');
            }
        });
    }

    initializeFavoriteButtons();
});






































