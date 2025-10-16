const form = document.getElementById('registrationForm');

// Form submit event
form.addEventListener('submit', function(e){
    e.preventDefault();

    // Get form values
    const fullName = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();

    // Clear errors
    document.querySelectorAll('.error').forEach(el => el.textContent = '');
    document.querySelectorAll('.error').forEach(el => el.classList.remove('show'));

    let valid = true;

    // Name validation
    if(fullName.length < 5){
        showError('nameError', 'Name must be at least 5 characters');
        valid = false;
    }

    // Email validation
    if(!email.includes('@')){
        showError('emailError', 'Enter a valid email address');
        valid = false;
    }

    // Phone validation
    const phoneRegex = /^[0-9]{10}$/;
    if(!phoneRegex.test(phone) || phone === "123456789"){
        showError('phoneError', 'Enter a valid 10-digit phone number');
        valid = false;
    }

    // Password validation
    if(password.length < 8 || password.toLowerCase() === 'password' || password.toLowerCase() === fullName.toLowerCase()){
        showError('passwordError', 'Password is not strong');
        valid = false;
    }

    // Confirm password
    if(password !== confirmPassword){
        showError('confirmPasswordError', 'Passwords do not match');
        valid = false;
    }

    if(valid){
        alert('Registration Successful!');
        form.reset();
        document.getElementById('passwordStrength').style.width = '0';
    }
});

// Show error
function showError(id, message){
    const el = document.getElementById(id);
    el.textContent = message;
    el.classList.add('show');
}

// Password strength indicator
const passwordInput = document.getElementById('password');
const strengthBar = document.getElementById('passwordStrength');

passwordInput.addEventListener('input', function(){
    const val = passwordInput.value;
    if(val.length === 0){
        strengthBar.style.width = '0';
        strengthBar.style.backgroundColor = 'transparent';
    } else if(val.length < 8){
        strengthBar.style.width = '33%';
        strengthBar.style.backgroundColor = 'red';
    } else if(val.length < 12){
        strengthBar.style.width = '66%';
        strengthBar.style.backgroundColor = 'orange';
    } else {
        strengthBar.style.width = '100%';
        strengthBar.style.backgroundColor = 'green';
    }
});
