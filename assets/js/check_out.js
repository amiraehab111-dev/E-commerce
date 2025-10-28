document.addEventListener('DOMContentLoaded', function() {
    // ========= Validation Functions =========
    function validateCardNumber(number) {
        return /^\d{16}$/.test(number.replace(/\s/g, ''));
    }

    function validateExpiry(expiry) {
        return /^\d{2}\/\d{2}$/.test(expiry);
    }

    function validateCVV(cvv) {
        return /^\d{3,4}$/.test(cvv);
    }
    // ========================================

    // Disable browser auto-validation
    document.getElementById('cc-name').required = false;
    document.getElementById('cc-number').required = false;
    document.getElementById('cc-expiration').required = false;
    document.getElementById('cc-cvv').required = false;

    // Display order summary
    function displayOrderSummary() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const orderSummary = document.getElementById('order-summary');
        const orderTotal = document.getElementById('order-total');
        
        orderSummary.innerHTML = '';
        
        if (cart.length === 0) {
            orderSummary.innerHTML = '<p class="text-center py-4">Your cart is empty</p>';
            orderTotal.textContent = 'Total: $0.00';
            return;
        }
        
        let total = 0;
        
        cart.forEach(item => {
            const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
            const itemTotal = price * (item.quantity || 1);
            total += itemTotal;
            
            const itemElement = document.createElement('div');
            itemElement.className = 'd-flex justify-content-between mb-2';
            itemElement.innerHTML = `
                <span>${item.name || 'Unknown Product'} x ${item.quantity || 1}</span>
                <span>$${itemTotal.toFixed(2)}</span>
            `;
            
            orderSummary.appendChild(itemElement);
        });
        
        orderTotal.textContent = `Total: $${total.toFixed(2)}`;
    }

    // Toggle credit card fields visibility
    document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
        radio.addEventListener('change', function() {
            const creditCardInfo = document.getElementById('credit-card-info');
            const creditCardDetails = document.getElementById('credit-card-details');
            
            if (this.id === 'paypal') {
                creditCardInfo.style.display = 'none';
                creditCardDetails.style.display = 'none';
            } else {
                creditCardInfo.style.display = 'flex';
                creditCardDetails.style.display = 'flex';
            }
        });
    });

    // Handle form submission
    document.getElementById('checkout-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cart.length === 0) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Your cart is empty!'
            });
            return;
        }

        // Validate payment data if credit card is selected
        const isCreditCard = document.getElementById('credit').checked || document.getElementById('debit').checked;
        
        if (isCreditCard) {
            // Temporarily show hidden fields for validation
            document.getElementById('credit-card-info').style.display = 'flex';
            document.getElementById('credit-card-details').style.display = 'flex';
            
            const cardName = document.getElementById('cc-name').value.trim();
            const cardNumber = document.getElementById('cc-number').value;
            const expiry = document.getElementById('cc-expiration').value;
            const cvv = document.getElementById('cc-cvv').value;
            
            if (!cardName) {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Please enter cardholder name'
                });
                return;
            }
            
            if (!validateCardNumber(cardNumber)) {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Please enter a valid 16-digit card number'
                });
                return;
            }
            
            if (!validateExpiry(expiry)) {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Please enter a valid expiry date (MM/YY)'
                });
                return;
            }
            
            if (!validateCVV(cvv)) {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Please enter a valid CVV (3 or 4 digits)'
                });
                return;
            }
        }

        // Complete purchase
        Swal.fire({
            icon: 'success',
            title: 'Order Completed!',
            text: 'Thank you for your purchase. Your order details will be emailed to you.',
            confirmButtonText: 'OK'
        }).then(() => {
            const cart = JSON.parse(localStorage.getItem('cart')) || [];
            const orders = JSON.parse(localStorage.getItem('orders')) || [];
            
            if (cart.length > 0) {
                const newOrder = {
                    id: 'ORD-' + Date.now().toString().slice(-6), 
                    date: new Date().toISOString(), 
                    items: [...cart], 
                    total: cart.reduce((total, item) => {
                        const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
                        return total + (price * (item.quantity || 1));
                    }, 0),
                    status: 'processing'
                };
                
                orders.push(newOrder);
                localStorage.setItem('orders', JSON.stringify(orders));
            }






            // Clear cart
            localStorage.removeItem('cart');
            // Redirect to home page
            window.location.href = '../HTML_pags/home.html';
        });
    });

    // Display order summary on page load
    displayOrderSummary();
});