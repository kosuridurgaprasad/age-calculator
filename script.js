
// Get HTML elements
let dobInput = document.getElementById("dob");
let result = document.getElementById("result");

// Set today's date as maximum date
let today = new Date();

dobInput.max = today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

// Calculate Age Function
function calculateAge() {

    let birthDate = new Date(dobInput.value);

    // Check empty input
    if (dobInput.value === "") {
        result.innerHTML = "Please select your date of birth!";
        return;
    }

    // Check future date
    if (birthDate > today) {
        result.innerHTML = "Please enter a valid date!";
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();

    let months = today.getMonth() - birthDate.getMonth();

    let days = today.getDate() - birthDate.getDate();

    // Adjust days
    if (days < 0) {
        months--;

        let previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );

        days = days + previousMonth.getDate();
    }

    // Adjust months
    if (months < 0) {
        years--;
        months = months + 12;
    }

    // Display result
    result.innerHTML =
        "<strong>" + years + "</strong> Years<br>" +
        "<strong>" + months + "</strong> Months<br>" +
        "<strong>" + days + "</strong> Days";
}

// Reset Function
function resetAge() {

    dobInput.value = "";

    result.innerHTML = "Your age will appear here";

}
