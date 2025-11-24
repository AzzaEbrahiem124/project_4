

document.getElementById("registerBtn").addEventListener("click", function () {

    let fname = document.getElementById("regFname").value;
    let sname = document.getElementById("regSname").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;
    let user = {
        fname: fname,
        sname: sname,
        email: email,
        password: password
    };
    localStorage.setItem("user", JSON.stringify(user))
    alert("Account created successfully!");
    window.location.href = "login.html"

})