function validateForm() {
    var errorMsg = '';
    var name = document.forms["regForm"]["name"].value.trim();
    var password = document.forms["regForm"]["password"].value;
    var email = document.forms["regForm"]["email"].value.trim();
    var phone = document.forms["regForm"]["phone"].value.trim();
    var sexM = document.forms["regForm"]["sex"][0].checked;
    var sexF = document.forms["regForm"]["sex"][1].checked;
    var dobDay = document.forms["regForm"]["dob_day"].value;
    var dobMonth = document.forms["regForm"]["dob_month"].value;
    var dobYear = document.forms["regForm"]["dob_year"].value;
    var langs = document.querySelectorAll('input[name="languages[]"]:checked');
    var address = document.forms["regForm"]["address"].value.trim();

    // --- Validation Logic ---
    if (!/^[a-zA-Z ]{6,}$/.test(name)) errorMsg += "Name must contain only alphabets and minimum 6 characters.<br>";
    if (password.length < 6) errorMsg += "Password must be at least 6 characters long.<br>";
    if (!/^[\w\.\-]+@[\w\-]+\.[a-zA-Z]{2,}$/.test(email)) errorMsg += "Please enter a valid email address.<br>";
    if (!/^\d{10}$/.test(phone)) errorMsg += "Phone number must be exactly 10 digits.<br>";
    if (!sexM && !sexF) errorMsg += "Please select Sex.<br>";
    if (dobDay == '' || dobMonth == '' || dobYear == '') errorMsg += "Complete Date of Birth is required.<br>";
    if (langs.length == 0) errorMsg += "Please select at least one language.<br>";
    if (address == '') errorMsg += "Address is required.<br>";

    document.getElementById("error").innerHTML = errorMsg;

    // --- NEW LOGIC: Save Data if No Errors ---
    if (errorMsg == '') {
        // 1. Get existing users from storage or create an empty array
        var users = JSON.parse(localStorage.getItem("users")) || [];

        // 2. Add the new user to the list
        var newUser = {
            username: name,  // We map 'name' to 'username' for login
            password: password
        };
        users.push(newUser);

        // 3. Save back to local storage
        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration Successful! You can now login.");
        window.location.href = "login.html"; // Redirect to login page
        return false; // Prevent form submission (since we handled it manually)
    }

    return false; // Prevent submission if there are errors
}