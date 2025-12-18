document.addEventListener('DOMContentLoaded', function() {
    console.log('Student Registration Portal Loaded ✅');
    
    const form = document.getElementById('regForm');
    const messageDiv = document.getElementById('message');
    
    // Load previous data from localStorage
    loadSavedData();
    
    // Real-time validation on input
    form.addEventListener('input', function(e) {
        validateField(e.target);
    });
    
    // Form submission
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        console.log('Form submitted!');
        
        if (validateForm()) {
            const studentData = getFormData();
            
            // Save to localStorage
            localStorage.setItem('studentData', JSON.stringify(studentData));
            console.log('Data saved to localStorage:', studentData);
            
            // Simulate API call
            showMessage('🎉 Registration Successful! Data saved locally.', 'success');
            
            // Reset form after 2 seconds
            setTimeout(() => {
                form.reset();
                clearErrors();
                hideMessage();
            }, 2000);
        } else {
            showMessage('❌ Please fix errors before submitting.', 'error-msg');
        }
    });
});

function getFormData() {
    return {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        dob: document.getElementById('dob').value,
        gender: document.querySelector('input[name="gender"]:checked')?.value || '',
        course: document.getElementById('course').value,
        timestamp: new Date().toISOString()
    };
}

function validateField(field) {
    const errorEl = document.getElementById(field.id + 'Error');
    if (!errorEl) return;
    
    errorEl.textContent = '';
    
    switch(field.id) {
        case 'name':
            if (field.value.length < 2) {
                errorEl.textContent = 'Name must be at least 2 characters';
            }
            break;
            
        case 'email':
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(field.value)) {
                errorEl.textContent = 'Enter valid email format';
            }
            break;
            
        case 'phone':
            const phonePattern = /^\d{10}$/;
            if (!phonePattern.test(field.value.replace(/\D/g, ''))) {
                errorEl.textContent = 'Phone must be exactly 10 digits';
            }
            break;
    }
}

function validateForm() {
    let isValid = true;
    clearErrors();
    
    // Check all required fields
    const requiredFields = ['name', 'email', 'phone', 'dob', 'course'];
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            document.getElementById(fieldId + 'Error').textContent = field.name + ' is required';
            isValid = false;
        } else {
            validateField(field);
        }
    });
    
    // Check gender
    if (!document.querySelector('input[name="gender"]:checked')) {
        isValid = false;
        showMessage('Please select your gender', 'error-msg');
    }
    
    return isValid;
}

function clearErrors() {
    document.querySelectorAll('.error').forEach(el => el.textContent = '');
}

function loadSavedData() {
    const saved = localStorage.getItem('studentData');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            Object.keys(data).forEach(key => {
                const field = document.querySelector(`[name="${key}"]`) || document.getElementById(key);
                if (field && key !== 'timestamp') {
                    field.value = data[key];
                }
            });
            console.log('Loaded saved data from localStorage');
        } catch (e) {
            console.log('No valid saved data found');
        }
    }
}

function showMessage(text, type) {
    const message = document.getElementById('message');
    message.textContent = text;
    message.className = `message ${type} show`;
}

function hideMessage() {
    const message = document.getElementById('message');
    message.className = 'message hidden';
}

// Check localStorage data on page load (for viva demo)
console.log('Check localStorage in Console: localStorage.getItem("studentData")');
