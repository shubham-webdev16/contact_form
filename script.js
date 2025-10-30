document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent actual form submission

    // Get form elements
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Error elements
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const successMessage = document.getElementById('successMessage');

    // Reset errors and success
    nameError.classList.add('hidden');
    emailError.classList.add('hidden');
    messageError.classList.add('hidden');
    successMessage.classList.add('hidden');

    let isValid = true;

    // Validate name
    if (name === '') {
        nameError.textContent = 'Name is required.';
        nameError.classList.remove('hidden');
        isValid = false;
    }

    // Validate email
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (email === '') {
        emailError.textContent = 'Email is required.';
        emailError.classList.remove('hidden');
        isValid = false;
    } else if (!emailRegex.test(email)) {
        emailError.textContent = 'Please enter a valid email address.';
        emailError.classList.remove('hidden');
        isValid = false;
    }

    // Validate message
    if (message === '') {
        messageError.textContent = 'Message is required.';
        messageError.classList.remove('hidden');
        isValid = false;
    }

    // If valid, show success
    if (isValid) {
        successMessage.classList.remove('hidden');
        // Optionally, clear the form
        document.getElementById('contact');
    }
});