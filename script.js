const name = document.querySelector('input[type="text"]');
const phone = document.querySelector('input[type="tel"]');
const email = document.querySelector('input[type="email"]');
const message = document.querySelector('textarea');

const nameError = document.querySelector('.name-error');
const phoneError = document.querySelector('.phone-error');
const emailError = document.querySelector('.email-error');
const messageError = document.querySelector('.message-error');

function validateName() {
    const nameValue = name.value.trim();
    
    if (nameValue.length === 0) {
        nameError.innerHTML = 'Name cannot be empty';
        nameError.style.display = 'block';
        return false;
    }
    
    if (nameValue.length < 3) {
        nameError.innerHTML = 'Name must be at least 3 characters long';
        nameError.style.display = 'block';
        return false;
    }
    
    nameError.style.display = 'block';
    nameError.innerHTML = '<i class="fa-solid fa-circle-check" style="color:green"></i>';
    return true;
}

function validatePhone() {
    const phonePattern = /^\+?[0-9]{10,15}$/;
    const phoneValue = phone.value.trim();
    
    if (phoneValue.length === 0) {
        phoneError.innerHTML = 'Phone number cannot be empty';
        phoneError.style.display = 'block';
        return false;
    }
    
    if (!phonePattern.test(phoneValue)) {
        phoneError.style.display = 'block';
        phoneError.innerHTML = 'Enter a valid phone number';
        return false;
    }
    
    phoneError.style.display = 'block';
    phoneError.innerHTML = '<i class="fa-solid fa-circle-check" style="color:green"></i>';
    return true;
}

function validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailValue = email.value.trim();

    if (emailValue.length === 0) {
        emailError.innerHTML = 'Email cannot be empty';
        emailError.style.display = 'block';
        return false;
    }
    
    if (!emailPattern.test(emailValue)) {
        emailError.style.display = 'block';
        emailError.innerHTML = 'Enter a valid email address';
        return false;
    }
    
    emailError.style.display = 'block';
    emailError.innerHTML = '<i class="fa-solid fa-circle-check" style="color:green"></i>';
    return true;
}

function validateMessage() {
    const messageValue = message.value.trim();
    
    if (messageValue.length === 0) {
        messageError.innerHTML = 'Message cannot be empty';
        messageError.style.display = 'block';
        return false;
    }
    
    if (messageValue.length < 10) {
        messageError.style.display = 'block';
        messageError.innerHTML = 'Message must be at least 10 characters long';
        return false;
    }
    
    messageError.style.display = 'block';
    messageError.innerHTML = '<i class="fa-solid fa-circle-check" style="color:green"></i>';
    return true;
}

function validateForm(event) {
    event.preventDefault();
    const isNameValid = validateName();
    const isPhoneValid = validatePhone();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();
    
    if (isNameValid && isPhoneValid && isEmailValid && isMessageValid) {  
        alert('Form submitted successfully!');
        
        name.value = '';
        phone.value = '';
        email.value = '';
        message.value = '';
        
        nameError.innerHTML = '';
        phoneError.innerHTML = '';
        emailError.innerHTML = '';
        messageError.innerHTML = '';
        
        nameError.style.display = 'none';
        phoneError.style.display = 'none';
        emailError.style.display = 'none';
        messageError.style.display = 'none';
    }
}

document.querySelector('form').addEventListener('submit', validateForm);
name.addEventListener('input', validateName);
phone.addEventListener('input', validatePhone);
email.addEventListener('input', validateEmail);
message.addEventListener('input', validateMessage);