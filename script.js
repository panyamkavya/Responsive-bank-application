function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let msg = document.getElementById("errorMsg");

    if (user === "user" && pass === "1234") {
        window.location.href = "dashboard.html"; 
    } else {
        msg.innerHTML = "Invalid username or password!";
    }
}
