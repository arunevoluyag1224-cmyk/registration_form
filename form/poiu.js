document.getElementById("registerForm").addEventListener("submit", function(e){
    e.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var gender = document.getElementById("gender").value;

    if(name === "" || email === "" || gender === ""){
        alert("Please fill all required fields");
        return;
    }

    document.getElementById("result").innerHTML =
        "Registration successful! Welcome, " + name;
});
