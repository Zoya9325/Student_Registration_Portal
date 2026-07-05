// Signup Function
function signup() {

    let email = document.getElementById("newEmail").value.trim();
    let password = document.getElementById("newPassword").value.trim();

    if (email === "" || password === "") {
        alert("Please fill all fields.");
        return;
    }

    // Save user credentials
    localStorage.setItem("studentEmail", email);
    localStorage.setItem("studentPassword", password);

    alert("Account created successfully!");

    // Go to login page
    window.location.href = "login.html";
}

// Login Function
function login() {

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let savedEmail = localStorage.getItem("studentEmail");
    let savedPassword = localStorage.getItem("studentPassword");

    if (email === savedEmail && password === savedPassword) {

        localStorage.setItem("studentLoggedIn", "true");

        alert("Login Successful!");

        // Open Student Registration Portal
        window.location.href = "index.html";

    } else {

        alert("Invalid Email or Password!");

    }
}