

    // --- Sign In Page Logic ---
    const signInSection = document.getElementById('login');
    if (signInSection) {
        const loginForm = signInSection.querySelector('form');
        const loginEmailInput = loginForm.querySelector('#email'); // Using original 'email' ID
        const loginPasswordInput = loginForm.querySelector('#password'); // Using original 'password' ID

        if (loginForm) {
            loginForm.addEventListener('submit', function(event) {
                event.preventDefault();

                const storedUser = localStorage.getItem('user');
                if (storedUser) {
                    const userData = JSON.parse(storedUser);
                    if (loginEmailInput.value === userData.email && loginPasswordInput.value === userData.password) {
                        window.location.href = 'assets/HTML_pags/home.html';
                        // In a real application, you would handle sessions or tokens here.
                    } else {
                        alert('Invalid email or password.');
                    }
                } else {
                    alert('No user registered. Please sign up first.');
                    window.location.href = 'assets/HTML_pags/registration.html';
                }
            });
        }
    }
    








