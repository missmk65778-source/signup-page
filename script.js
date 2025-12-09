
let signupForm = document.getElementById("sighnupform");

if (signupForm) {
    signupForm.onsubmit = function (event) {
        event.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let pass = document.getElementById("password").value;

        localStorage.setItem("name", name);
        localStorage.setItem("email", email);
        localStorage.setItem("password", pass);

        alert("Signup Complete!");


        window.location = "login.html";


    }
}




let loginForm = document.getElementById("loginform");

if (loginForm) {
    loginForm.onsubmit = function (event) {
        event.preventDefault();

        let email = document.getElementById("loginEmail").value;
        let pass = document.getElementById("loginPassword").value;

        
        
        let savedEmail = localStorage.getItem("email");
        let savedPass = localStorage.getItem("password");

        if (email === savedEmail && pass === savedPass) {
            alert("Login Successful!");



            window.location = "index.html";


        } else {
            document.getElementById("errorMsg").innerText = "Wrong email or password!";
        }
    }
}




