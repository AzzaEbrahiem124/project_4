
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
});


document.getElementById("loginBtn").addEventListener("click", function () {
    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value.trim();
    let userSaved = JSON.parse(localStorage.getItem("user"))


    if (!userSaved) {
        alert("No account found please register first");
        return;
    }

    if (email === userSaved.email && password === userSaved.password) {
        localStorage.setItem("isLoggedIn", true)
        alert("Login successful!");
        window.location.href = "index.html";
    }
    else {
        alert("Incorrect email or password ")
    }


});