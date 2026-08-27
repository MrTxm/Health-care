(function () {
    'use strict';

    const container = document.getElementById('container');
    const registerBtn = document.getElementById('register');
    const loginBtn = document.getElementById('login');
    const checkForm = document.getElementById('checkAppointmentForm');
    const appointmentForm = document.getElementById('appointmentForm');
    const checkMessage = document.getElementById('checkMessage');
    const appointmentMessage = document.getElementById('appointmentMessage');
    const popup = document.getElementById('popup');
    const paymentSelect = document.getElementById('payment');
    const paymentFields = document.getElementById('paymentFields');
    const cardNumber = document.getElementById('cardNumber');
    const cardExpiry = document.getElementById('cardExpiry');
    const dateInput = document.getElementById('date');

    function setMessage(element, message, type) {
        if (!element) return;
        element.textContent = message || '';
        element.className = type ? 'appointment-message ' + type : 'appointment-message';
    }

    function setView(checkView) {
        if (!container) return;
        container.classList.toggle('active', checkView);
        setMessage(checkMessage, '', '');
    }

    registerBtn?.addEventListener('click', function () {
        setView(true);
    });

    loginBtn?.addEventListener('click', function () {
        setView(false);
    });

    document.getElementById('backToBooking')?.addEventListener('click', function () {
        setView(false);
    });

    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        dateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    function updatePaymentFields() {
        if (!paymentSelect || !paymentFields) return;
        const hasPayment = Boolean(paymentSelect.value);
        paymentFields.classList.toggle('is-hidden', !hasPayment);
        paymentFields.setAttribute('aria-hidden', String(!hasPayment));

        if (cardNumber) cardNumber.required = hasPayment;
        if (cardExpiry) cardExpiry.required = hasPayment;
    }

    paymentSelect?.addEventListener('change', updatePaymentFields);
    updatePaymentFields();

    checkForm?.addEventListener('submit', function (event) {
        event.preventDefault();

        const username = document.getElementById('patientName')?.value.trim();
        const patientId = document.getElementById('patientId')?.value.trim();

        if (!username || !patientId) {
            setMessage(checkMessage, 'Please enter both patient name and patient ID.', 'error');
            return;
        }

        // This project uses a frontend demonstration login/check flow.
        if (username.toLowerCase() === 'tom' && patientId === '123') {
            openPopup();
            setMessage(checkMessage, '', '');
        } else {
            setMessage(checkMessage, 'Invalid patient name or ID. Please check your details.', 'error');
        }
    });

    appointmentForm?.addEventListener('submit', function (event) {
        event.preventDefault();
        bookAppointment();
    });

    appointmentForm?.addEventListener('reset', function () {
        window.setTimeout(function () {
            updatePaymentFields();
            setMessage(appointmentMessage, '', '');
        }, 0);
    });

    function bookAppointment() {
        if (!appointmentForm) return;

        if (!appointmentForm.checkValidity()) {
            appointmentForm.reportValidity();
            setMessage(appointmentMessage, 'Please complete all required appointment details.', 'error');
            return;
        }

        const appointmentData = {
            name: document.getElementById('name').value.trim(),
            guardian: document.getElementById('Gname').value.trim(),
            nic: document.getElementById('NICno').value.trim(),
            contact: document.getElementById('Contac').value.trim(),
            date: dateInput.value,
            time: document.getElementById('time').value,
            doctor: document.getElementById('doctor').value,
            payment: paymentSelect.value,
            card: cardNumber?.value.trim() || '',
            cardExpiry: cardExpiry?.value || ''
        };

        try {
            const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
            appointments.push(appointmentData);
            localStorage.setItem('appointments', JSON.stringify(appointments));
            setMessage(appointmentMessage, 'Appointment saved successfully.', 'success');
            appointmentForm.reset();
            updatePaymentFields();
        } catch (error) {
            console.error('Unable to save appointment:', error);
            setMessage(appointmentMessage, 'The appointment could not be saved. Please try again.', 'error');
        }
    }

    function openPopup() {
        if (!popup) return;
        popup.classList.add('is-open');
        popup.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        popup.querySelector('.btn-close')?.focus();
    }

    window.closePopup = function () {
        if (!popup) return;
        popup.classList.remove('is-open');
        popup.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
    };

    window.cancelAppointment = function () {
        const confirmed = window.confirm('Are you sure you want to cancel this appointment?');
        if (!confirmed) return;
        window.alert('Appointment cancelled successfully.');
        window.closePopup();
    };

    window.ChangeAppointment = function () {
        window.location.href = 'Checkap.html';
    };

    // Keep the old misspelled function name available for compatibility with any old references.
    window.ChangeAppoinment = window.ChangeAppointment;

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && popup?.classList.contains('is-open')) {
            window.closePopup();
        }
    });

    popup?.addEventListener('click', function (event) {
        if (event.target === popup) window.closePopup();
    });
})();
