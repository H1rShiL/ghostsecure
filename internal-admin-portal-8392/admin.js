// admin logic with credentials in JS
const validUser = 'admin';
const validPass = '1234';

window.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const message = document.getElementById('message');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;
        if (user === validUser && pass === validPass) {
            window.location.href = 'dashboard.html';
        } else {
            message.textContent = 'Invalid credentials';
        }
    });
});
