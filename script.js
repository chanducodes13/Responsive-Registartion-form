// Check login status on page load
window.onload = function() {
    console.log('Page loaded, checking sessionStorage...');
    const storedEmail = sessionStorage.getItem('userEmail');
    if (storedEmail) {
        console.log('Found stored email:', storedEmail);
        showWelcomePage(storedEmail);
    } else {
        console.log('No stored email, showing login form.');
        toggleForm('login');
    }
};

// Toggle between login and register
function toggleForm(formType) {
    console.log('Toggling to:', formType);
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const welcomePage = document.getElementById('welcome-page');

    welcomePage.style.display = 'none';

    if (formType === 'login') {
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
    } else {
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
    }
}

// Show welcome page with user email
function showWelcomePage(email) {
    console.log('Showing welcome page for:', email);
    document.getElementById('login-form').classList.remove('active');
    document.getElementById('register-form').classList.remove('active');

    const welcomePage = document.getElementById('welcome-page');
    welcomePage.style.display = 'block';
    document.getElementById('welcome-message').textContent = `Welcome, ${email}!`;
}

// Handle registration submission (auto-login)
function handleRegister(event) {
    event.preventDefault();
    console.log('Register form submitted');

    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;

    if (password !== confirm) {
        alert('Passwords do not match!');
        return false;
    }

    if (password.length < 6) {
        alert('Password must be at least 6 characters.');
        return false;
    }

    console.log('Registering user:', { name, email, password });

    // Store in sessionStorage (auto-login)
    sessionStorage.setItem('userEmail', email);
    sessionStorage.setItem('authToken', 'simulated-jwt-token-12345');
    console.log('Stored in sessionStorage after registration:', { email });

    document.getElementById('register').reset();

    showWelcomePage(email);
    alert('Registration successful! You are now logged in.');

    return false;
}

// Handle login submission
function handleLogin(event) {
    event.preventDefault();
    console.log('Login form submitted');

    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    if (email === '' || password === '') {
        alert('Please fill in both fields.');
        return false;
    }

    sessionStorage.setItem('userEmail', email);
    sessionStorage.setItem('authToken', 'simulated-jwt-token-12345');
    console.log('Stored in sessionStorage:', { email, token: 'simulated-jwt-token-12345' });

    document.getElementById('login').reset();
    showWelcomePage(email);

    return false;
}

// Logout function
function logout() {
    console.log('Logging out, clearing sessionStorage');
    sessionStorage.removeItem('userEmail');
    sessionStorage.removeItem('authToken');

    document.getElementById('welcome-page').style.display = 'none';
    toggleForm('login');
    document.getElementById('register').reset();
}