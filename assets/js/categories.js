document.addEventListener('DOMContentLoaded', () => {
    // Get the Living Room button 
    const livingRoomButton = document.getElementById('livingRoomButton');
    if (livingRoomButton) {
        livingRoomButton.addEventListener('click', () => {
            window.location.href = 'products.html?category=Living Room';
        });
    } else {
        console.error("Living Room button not found");
    }

    // Get the Bed Room button
    const bedRoomButton = document.getElementById('bedRoomButton');
    if (bedRoomButton) {
        bedRoomButton.addEventListener('click', () => {
            window.location.href = 'products.html?category=Bed Room';
        });
    } else {
        console.error("Bed Room button not found");
    }

    // Get the Office Room button 
         const officeRoomButton = document.getElementById('officeRoomButton');
    if (officeRoomButton) {
        officeRoomButton.addEventListener('click', () => {
            window.location.href = 'products.html?category=Office Room';
        });
    } else {
        console.error("Office Room button not found");
    }

    // Get the Dining Room button 
    const diningRoomButton = document.getElementById('diningRoomButton');
    if (diningRoomButton) {
        diningRoomButton.addEventListener('click', () => {
            window.location.href = 'products.html?category=Dining Room';
        });
    } else {
        console.error("Dining Room button not found");
    }

    
});