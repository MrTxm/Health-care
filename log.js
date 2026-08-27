'use strict';

document.addEventListener('DOMContentLoaded', function () {
    const logregBox = document.querySelector('.logreg-box');
    const loginLink = document.querySelector('.login-Link');
    const registerLink = document.querySelector('.register-Link');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const errorMessage = document.getElementById('error-message');

    if (registerLink && logregBox) {
        registerLink.addEventListener('click', function (event) {
            event.preventDefault();
            logregBox.classList.add('active');
        });
    }

    if (loginLink && logregBox) {
        loginLink.addEventListener('click', function (event) {
            event.preventDefault();
            logregBox.classList.remove('active');
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const role = document.getElementById('role')?.value.trim();
            const username = document.getElementById('loginUsername')?.value.trim();
            const password = document.getElementById('loginPassword')?.value.trim();

            // Preserve the original demonstration credentials while correcting
            // the old OR-condition that allowed an incorrect password.
            const validAdmin = role === 'Admin' && username === 'Admin' && password === '1234';
            const validDoctor = role === 'Doctor' && username === 'Doctor' && password === '456';

            if (validAdmin) {
                window.location.href = 'Dash.html';
                return;
            }

            if (validDoctor) {
                window.location.href = 'DDASH.html';
                return;
            }

            if (errorMessage) {
                errorMessage.textContent = 'Invalid role, username, or password.';
                errorMessage.style.display = 'block';
            } else {
                alert('Invalid role, username, or password.');
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', function (event) {
            event.preventDefault();
            alert('Registration form submitted for demonstration.');
        });
    }

    document.querySelectorAll('#loginForm input, #loginForm select').forEach(function (field) {
        field.addEventListener('input', function () {
            if (errorMessage) errorMessage.style.display = 'none';
        });
    });
});
