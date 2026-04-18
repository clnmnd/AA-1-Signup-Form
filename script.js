function validateForm() {

    // CLEAR ALL ERRORS + SUCCESS MESSAGE
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("birthError").innerHTML = "";
    document.getElementById("sexError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("topicError").innerHTML = "";
    document.getElementById("learnError").innerHTML = "";
    document.getElementById("freqError").innerHTML = "";
    document.getElementById("successMsg").innerHTML = "";

    let isValid = true;

// PERSONAL INFORMATION
// Full Name validation

let name = document.getElementById("fullName").value.trim();
if (name.length < 2) {
    document.getElementById("nameError").innerHTML = "Full name must be at least 2 characters.";
    isValid = false;
}

// Birthdate + age validation
let birthdate = document.getElementById("birthdate").value;
if (birthdate === "") {
    document.getElementById("birthError").innerHTML = "Please enter your birthdate.";
    isValid = false;
} else {
    let today = new Date();
    let birth = new Date(birthdate);
    let age = today.getFullYear() - birth.getFullYear();

// Adjust age if birthday hasn't happened yet this year
let m = today.getMonth() - birth.getMonth();
if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
}

if (age < 13) {
    document.getElementById("birthError").innerHTML = "You must be at least 13 years old to sign up.";
    isValid = false;
}
}

// Sex radio button validation using loop
let sex = document.getElementsByName("sex");
let sexSelected = false;
for (let i = 0; i < sex.length; i++) {
    if (sex[i].checked) {
        sexSelected = true;
    }
}
if (!sexSelected) {
    document.getElementById("sexError").innerHTML = "Please select your sex.";
    isValid = false;
}

// Email validation
let email = document.getElementById("email").value.trim();
if (email === "" || !email.includes("@") || !email.includes(".")) {
    document.getElementById("emailError").innerHTML = "Please enter a valid email address (must include @ and a domain).";
    isValid = false;
}

// ACCOUNT DETAILS
    
// Username validation
let username = document.getElementById("username").value.trim();
let pattern = /^[a-zA-Z0-9]+$/;
if (username.length < 8 || username.length > 20) {
    document.getElementById("userError").innerHTML = "Username must be 8 - 20 characters long.";
    isValid = false;
}
if (!pattern.test(username)) {
    document.getElementById("userError").innerHTML += "<br>Username can only contain letters and numbers (no spaces or symbols).";
    isValid = false;
}

// Password validation
let password = document.getElementById("password").value;
if (password.length < 10) {
    document.getElementById("passError").innerHTML = "Password must be at least 10 characters long.";
    isValid = false;
}

if (!/[A-Z]/.test(password)) {
    document.getElementById("passError").innerHTML += "<br>Must include at least one uppercase letter.";
    isValid = false;
}

if (!/[a-z]/.test(password)) {
    document.getElementById("passError").innerHTML += "<br>Must include at least one lowercase letter.";
    isValid = false;
}

if (!/[0-9]/.test(password)) {
    document.getElementById("passError").innerHTML += "<br>Must include at least one number.";
    isValid = false;
}

// Confirm password validation
let confirm = document.getElementById("confirmPassword").value;
if (confirm !== password) {
    document.getElementById("confirmError").innerHTML = "Passwords must match exactly.";
    isValid = false;
}

// MENTAL HEALTH QUESTIONS

// Dropdown validation
let topic = document.getElementById("topic").value;
if (topic === "") {
    document.getElementById("topicError").innerHTML = "Please choose a mental health topic.";
    isValid = false;
}

// Checkbox validation using loop
let learn = document.getElementsByName("learn");
let checked = false;
for (let i = 0; i < learn.length; i++) {
    if (learn[i].checked) {
        checked = true;
    }
}

if (!checked) {
    document.getElementById("learnError").innerHTML = "Select at least one self-care activity.";
    isValid = false;
}

// Radio validation using loop
let freq = document.getElementsByName("frequency");
let freqSelected = false;
for (let i = 0; i < freq.length; i++) {
    if (freq[i].checked) {
        freqSelected = true;
    }
}

if (!freqSelected) {
    document.getElementById("freqError").innerHTML = "Please select how often you relax.";
    isValid = false;
}
// SUCCESS MESSAGE
if (isValid) {
    document.getElementById("successMsg").innerHTML = "🌿 You're all set! Welcome to your mental wellness journey.";
}
return isValid;
}