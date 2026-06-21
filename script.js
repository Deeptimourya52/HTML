const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email === "") {
        alert("Email is required");
        return;
    }

    if(!emailPattern.test(email)) {
        alert("Enter a valid email");
        return;
    }

    if(password === "") {
        alert("Password is required");
        return;
    }

    if(password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    alert("Login Successful!");
});
document.getElementById("showPass")
.addEventListener("change", function() {

    const pass = document.getElementById("password");

    pass.type =
        this.checked ? "text" : "password";
});