let passLength = document.getElementById('pass-length');
let uppercase = document.getElementById('uppercase');
let lowercase = document.getElementById('lowercase');
let numbers = document.getElementById('numbers');
let symbols = document.getElementById('symbols');
let generateBtn = document.getElementById('generate-btn');
let passwordDisplay = document.getElementById('password-display');


generateBtn.addEventListener('click', () => {
    let length = parseInt(passLength.value)
    let chars = ''
    if (uppercase.checked) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (lowercase.checked) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (numbers.checked) chars += '0123456789';
    if (symbols.checked) chars += '!@#$%^&*()_+~`|}{[]:;?><,./-=';
    if (chars.length === 0 || isNaN(length) || length < 6 || length > 96) {
        showToast('Select length (6–96) & at least one option', 'error');
        return;
    }
    let password = ''
    for (let i = 0; i < length; i++){
        password += chars.charAt(Math.floor(Math.random() * chars.length))    
    }
    passwordDisplay.textContent = '';
    let passwordText = document.createElement('span');
    passwordText.id = 'password-text';
    passwordText.textContent = password;

    passwordDisplay.appendChild(passwordText);
    let copyBtn = document.createElement('button');
    copyBtn.id = 'copy-btn';
    copyBtn.textContent = 'Copy';
    copyBtn.innerHTML = `<i class="fa-solid fa-copy"></i> Copy`;
    passwordDisplay.appendChild(copyBtn);
    copyBtn.addEventListener('click', () => {
        if (passwordText.textContent === '') {
            showToast('No password to copy!', 'error');
            return;
        }

        navigator.clipboard.writeText(passwordText.textContent).then(() => {
            showToast('Password copied to clipboard!', 'success');
        }).catch(err => {
            showToast('Failed to copy password!', 'error');
        });
    });
});

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast show ' + type;
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}