
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const mobile = document.getElementById("mobile").value;
    const password = document.getElementById("password").value;

    alert(
        "Name: " + name +
        "\nMobile: " + mobile +
        "\nPassword: Received"
    );
});
