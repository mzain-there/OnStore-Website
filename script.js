document.addEventListener('DOMContentLoaded', () => {
    // Select the Modal and its components
    const modal = document.getElementById('cartModal');
    const closeBtn = document.getElementById('closeModal');
    const buyNowBtn = document.getElementById('buyNowBtn');
    
    // UI Elements inside the Modal (Custom Alert)
    const nameLabel = document.getElementById('modalProductName');
    const priceLabel = document.getElementById('modalProductPrice');
    const qtyInput = document.getElementById('itemQty');

    // Select all 6 "plus" buttons
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');

    /**
     * 1. OPEN MODAL LOGIC
     * Listens for a click on any of the 6 product buttons
     */
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Pull data from the clicked button's attributes
            const name = btn.getAttribute('data-name');
            const price = btn.getAttribute('data-price');

            // Update the Modal text
            nameLabel.innerText = name;
            priceLabel.innerText = `$${price}`;
            qtyInput.value = 1; // Reset quantity to 1 for every new selection

            // Show the modal and disable background scrolling
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    });

    /**
     * 2. CLOSE MODAL LOGIC
     */
    const closeModal = () => {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    };

    closeBtn.addEventListener('click', closeModal);

    // Close modal if user clicks on the dark background
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    /**
     * 3. BUY NOW REDIRECTION
     * Redirects to contact.html with product details in the URL
     */
    buyNowBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        const productName = nameLabel.innerText;
        const quantity = qtyInput.value;

        // Construct the URL to your contact page
        // This passes the product name and qty as "parameters"
        const destination = `contact.html?product=${encodeURIComponent(productName)}&qty=${quantity}`;
        
        // Redirect the user
        window.location.href = destination;
    });
});

// Sign-In Logic
const loginForm = document.getElementById('loginForm');
const successModal = document.getElementById('successModal');
const successContent = document.getElementById('successContent');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop page refresh

        // Show Modal with Animation
        successModal.classList.remove('hidden');
        setTimeout(() => {
            successContent.classList.remove('scale-95', 'opacity-0');
            successContent.classList.add('scale-100', 'opacity-100');
        }, 10);
    });
}

// Function to Close Success Modal
function closeSuccessModal() {
    successContent.classList.remove('scale-100', 'opacity-100');
    successContent.classList.add('scale-95', 'opacity-0');
    
    setTimeout(() => {
        successModal.classList.add('hidden');
        // Redirect to home or dashboard after closing
        window.location.href = "index.html"; 
    }, 300);
}