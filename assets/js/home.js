document.addEventListener('DOMContentLoaded', function() {
    const goToProductsButton = document.getElementById('goToProductsButton');
    if (goToProductsButton) {
        goToProductsButton.addEventListener('click', function() {
            window.location.href = '../HTML_pags/products.html'; 
        });
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const  goToCategoriesButton = document.getElementById('goToCategoriesButton');
    if (goToCategoriesButton) {
        goToCategoriesButton.addEventListener('click', function() {
            window.location.href = '../HTML_pags/categories.html'; 
        });
    }
});



document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('product-search-form');
    const searchInput = document.getElementById('product-search-input');
    const resultsContainer = document.getElementById('search-results');

    
    const products = [
        {
            "id": "product-1",
"name": "UrbanLiving",

"price": "$34.99",
"image": "../imgs/product-1.png",
"url": "../HTML_pags/products/product-1.html"
},
{
"id": "product-2",
"name": "UrbanLiving",

"price": "$39.99",
"image": "../imgs/product-2.png",
"url": "../HTML_pags/products/product-2.html"
},
{
"id": "product-3",
"name": "UrbanLiving",

"price": "$49.99",
"image": "../imgs/product-3.png",
"url": "../HTML_pags/products/product-3.html"
},
{
"id": "product-4",
"name": "UrbanLiving",

"price": "$349.99",
"image": "../imgs/sofa.png",
"url": "../HTML_pags/products/product-4.html"
},
{
"id": "product-5",
"name": "Modern Deep Green Velvet Sofa",

"price": "$799.99",
"image": "../imgs/couch.png",
"url": "../HTML_pags/products/product-5.html"
},
{
"id": "product-6",
"name": "Luxe Curve Modular",

"price": "$4,200",
"image": "../imgs/product-5.jpg",
"url": "../HTML_pags/products/product-6.html"
},
{
"id": "product-7",
"name": "Mirage Wave Center Table",

"price": "$4,800",
"image": "../imgs/product-8.jpg",
"url": "../HTML_pags/products/product-7.html"
},
{
"id": "product-8",
"name": "Nova Radiance Starburst Chandelier",

"price": "$3,750",
"image": "../imgs/product-11.jpg",
"url": "../HTML_pags/products/product-8.html"
},
{
"id": "product-9",
"name": "Luxury Modern Upholstered King Bed Set",

"price": "$1,799.99",
"image": "../imgs/product-12.jpg",
"url": "../HTML_pags/products/product-9.html"
},
{
"id": "product-10",
"name": "Luxury Modern Upholstered King Bed Set",

"price": "$1,799.99",
"image": "../imgs/product-10.jpg",
"url": "../HTML_pags/products/product-10.html"

},
{
"id": "product-11",
"name": "Luxury Home Office / Study",

"price": "$50,200 USD",
"image": "../imgs/product-4.jpg",
"url": "../HTML_pags/products/product-11.html"
},
{
"id": "product-12",
"name": "Luxury Home Office / Study",

"price": "$50,200 USD",
"image": "../imgs/product-22.jpg",
"url": "../HTML_pags/products/product-12.html"
},
{
"id": "product-13",
"name": "Luxury Home Office / Study",

"price": "$50,200 USD",
"image": "../imgs/product-23.jpg",
"url": "../HTML_pags/products/product-13.html"
},
{
"id": "product-14",
"name": "Luxury Home Office / Study",

"price": "$50,200 USD",
"image": "../imgs/product-24.jpg",
"url": "../HTML_pags/products/product-14.html"
},
{
"id": "product-15",
"name": "Nova Radiance Starburst Chandelier",

"price": "$3,750",
"image": "../imgs/product-14.jpg",
"url": "../HTML_pags/products/product-15.html"
},
{
"id": "product-16",
"name": "UrbanLiving",

"price": "$349.99",
"image": "../imgs/product-15.png",
"url": "../HTML_pags/products/product-16.html"
},
{
"id": "product-17",
"name": "Empire",

"price": "$41.000",
"image": "../imgs/product-6.jpg",
"url": "../HTML_pags/products/product-17.html"
},
{
"id": "product-18",
"name": "Empire",

"price": "$41.000",
"image": "../imgs/product-16.jpg",
"url": "../HTML_pags/products/product-18.html"
},
{
"id": "product-19",
"name": "Empire",

"price": "$41.000",
"image": "../imgs/product-17.jpg",
"url": "../HTML_pags/products/product-19.html"
},
{
"id": "product-20",
"name": "Empire",

"price": "$41.000",
"image": "../imgs/product-18.jpg",
"url": "../HTML_pags/products/product-20.html"
},
{
"id": "product-21",
"name": "Empire",

"price": "$41.000",
"image": "../imgs/product-19.jpg",
"url": "../HTML_pags/products/product-21.html"
},
{
"id": "product-22",
"name": "Empire",

"price": "$41.000",
"image": "../imgs/product-20.jpg",
"url": "../HTML_pags/products/product-22.html"
},
{
"id": "product-23",
"name": "Empire",
"price": "$41.000",
"image": "../imgs/product-21.jpg",
"url": "../HTML_pags/products/product-23.html"

},
{
"id": "product-24",
"name": "modern living",

"price": "$21.000",
"image": "../imgs/product-9.jpg",
"url": "../HTML_pags/products/product-24.html"
},
{
"id": "product-25",
"name": "modern living",
"price": "$20.000",
"image": "../imgs/product-7.jpg",
"url": "../HTML_pags/products/product-25.html"
},
    ];

    // Show results when typing
    searchInput.addEventListener('input', function() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm)
        );
        displayResults(filteredProducts);
    });

    // Display results function
    function displayResults(filteredProducts) {
        resultsContainer.innerHTML = '';
        
        if (filteredProducts.length === 0) {
            resultsContainer.innerHTML = '<div class="no-results">No products found</div>';
            return;
        }

        filteredProducts.forEach(product => {
            const productElement = document.createElement('a');
            productElement.href = product.url;
            productElement.className = 'search-result-item';
            productElement.innerHTML = `
                <img class=" rounded-5 w-25 img-fluid" src="${product.image}" alt="${product.name}">
                <div>
                    <h5 class=" fs-4">${product.name}</h5>
                    <p>${product.price}</p>
                </div>
            `;
            resultsContainer.appendChild(productElement);
        });
    }

    
    document.addEventListener('click', function(e) {
        if (!searchForm.contains(e.target)) {
            resultsContainer.style.display = 'none';
        }
    });

    
    searchInput.addEventListener('click', function() {
        resultsContainer.style.display = 'block';
    });
});