document.addEventListener('DOMContentLoaded', function() {
    // --- Registration Page Logic ---
    const registrationSection = document.getElementById('registration');
    if (registrationSection) {
        const registrationForm = registrationSection.querySelector('form');
        const firstNameInput = registrationForm.querySelector('#firstName');
        const lastNameInput = registrationForm.querySelector('#lastName');
        const registerEmailInput = registrationForm.querySelector('#email'); // Using original 'email' ID
        const registerPasswordInput = registrationForm.querySelector('#password'); // Using original 'password' ID
        const addressInput = registrationForm.querySelector('#address');
        const countrySelect = registrationForm.querySelector('select');

        function createValidationIcon() {
            const span = document.createElement('span');
            span.classList.add('validation-icon');
            span.style.marginLeft = '5px';
            return span;
        }

        function createHint(text) {
            const div = document.createElement('div');
            div.classList.add('form-text');
            div.style.display = 'none';
            div.textContent = text;
            return div;
        }

        function showValidationStatus(inputElement, isValid) {
            let icon = inputElement.nextElementSibling;
            if (!icon || !icon.classList.contains('validation-icon')) {
                icon = createValidationIcon();
                inputElement.parentNode.insertBefore(icon, inputElement.nextSibling);
            }
            icon.textContent = isValid ? '✔' : '✖';
            icon.style.color = isValid ? 'green' : 'red';
        }

        function showHintOnFocus(inputElement, hintText) {
            let hint = inputElement.nextElementSibling;
            if (!hint || !hint.classList.contains('form-text')) {
                hint = createHint(hintText);
                inputElement.parentNode.insertBefore(hint, inputElement.nextSibling);
            } else {
                hint.textContent = hintText;
                hint.style.display = 'none'; // Hide if already present and focused again
            }
            inputElement.addEventListener('focus', () => {
                hint.style.display = 'block';
            });
            inputElement.addEventListener('blur', () => {
                hint.style.display = 'none';
            });
        }

        if (firstNameInput) {
            showHintOnFocus(firstNameInput, 'Must be at least 2 letters and contain only letters.');
            firstNameInput.addEventListener('input', () => {
                const isValid = firstNameInput.value.length > 2 && /^[A-Za-z]+$/.test(firstNameInput.value);
                showValidationStatus(firstNameInput, isValid);
            });
        }

        if (lastNameInput) {
            showHintOnFocus(lastNameInput, 'Must be at least 2 letters and contain only letters.');
            lastNameInput.addEventListener('input', () => {
                const isValid = lastNameInput.value.length > 2 && /^[A-Za-z]+$/.test(lastNameInput.value);
                showValidationStatus(lastNameInput, isValid);
            });
        }

        if (registerEmailInput) {
            showHintOnFocus(registerEmailInput, 'Please enter a valid email address.');
            registerEmailInput.addEventListener('input', () => {
                const isValid = /\S+@\S+\.\S+/.test(registerEmailInput.value);
                showValidationStatus(registerEmailInput, isValid);
            });
        }

        if (registerPasswordInput) {
            showHintOnFocus(registerPasswordInput, 'Must be at least 6 characters long.');
            registerPasswordInput.addEventListener('input', () => {
                const isValid = registerPasswordInput.value.length >= 6;
                showValidationStatus(registerPasswordInput, isValid);
            });
        }

        if (registrationForm) {
            registrationForm.addEventListener('submit', function(event) {
                event.preventDefault();

                const isFirstNameValid = firstNameInput ? (firstNameInput.value.length > 2 && /^[A-Za-z]+$/.test(firstNameInput.value)) : true;
                const isLastNameValid = lastNameInput ? (lastNameInput.value.length > 2 && /^[A-Za-z]+$/.test(lastNameInput.value)) : true;
                const isEmailValid = registerEmailInput ? /\S+@\S+\.\S+/.test(registerEmailInput.value) : true;
                const isPasswordValid = registerPasswordInput ? registerPasswordInput.value.length >= 6 : true;

                if (firstNameInput) showValidationStatus(firstNameInput, isFirstNameValid);
                if (lastNameInput) showValidationStatus(lastNameInput, isLastNameValid);
                if (registerEmailInput) showValidationStatus(registerEmailInput, isEmailValid);
                if (registerPasswordInput) showValidationStatus(registerPasswordInput, isPasswordValid);

                if (isFirstNameValid && isLastNameValid && isEmailValid && isPasswordValid) {
                    const userData = {
                        email: registerEmailInput.value,
                        password: registerPasswordInput.value
                    };
                    localStorage.setItem('user', JSON.stringify(userData));
                    window.location.href = '../../index.html'; // save data of user signin  in page
                } else {
                    alert('Please correct the highlighted fields.');
                }
            });
        }
    }
});