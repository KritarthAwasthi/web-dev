document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault(); // Stop the form from refreshing the page

    // 1. Get the values the user typed in
    var inputUser = document.getElementById("username").value.trim();
    var inputPass = document.getElementById("password").value;

    // 2. Retrieve the list of registered users from storage
    var users = JSON.parse(localStorage.getItem("users")) || [];

    // 3. Check if the user exists
    var userFound = users.find(function(user) {
        return user.username === inputUser;
    });

    // 4. LOGIC: If user does not exist
    if (!userFound) {
        alert("Please register first");
        return; // Stop here, do not log in
    }

    // 5. If user exists, check password
    if (userFound.password === inputPass) {
        alert("Login Successful!");
        // Redirect to your main page here, e.g.:
        // window.location.href = "dashboard.html"; 
    } else {
        alert("Incorrect Password");
    }
});