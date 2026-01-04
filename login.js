const securityCodeEl = document.getElementById("securityCode");
const refreshBtn = document.getElementById("refresh");
const form = document.getElementById("loginForm");
const message = document.getElementById("message");

let generatedCode = "";

// Generate random 4-digit code
function generateCode() {
    generatedCode = Math.floor(1000 + Math.random() * 9000).toString();
    securityCodeEl.textContent = generatedCode;
}

// Refresh code
refreshBtn.addEventListener("click", generateCode);

// Validate form
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const userCode = document.getElementById("userCode").value;

    if (userCode === generatedCode) {
    message.style.color = "#00ff9c";
    message.textContent = "Verification successful! ✅";

    // Save login state
    localStorage.setItem("isLoggedIn", "true");

    // Redirect to dashboard
    setTimeout(() => {
        window.location.href = "dashboard.html";
    }, 800);
} else {
    message.style.color = "#ff6b6b";
    message.textContent = "Incorrect security code ❌";
    generateCode();
}

});

// Initial load
generateCode();
