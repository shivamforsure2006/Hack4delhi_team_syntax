// Auth check
if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "loginpage.html";
}




function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    document.querySelectorAll('.menu li').forEach(item => {
        item.classList.remove('active');
    });

    document.getElementById(sectionId).classList.add('active');
    event.target.classList.add('active');
}

function markAttendance() {
    const status = document.getElementById("status");
    status.textContent = "Present ✅";
    status.style.color = "#00ff9c";
}

function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "loginpage.html";
}

/* Profile photo upload & persistence */
document.addEventListener('DOMContentLoaded', () => {
    const photoInput = document.getElementById('photoInput');
    const uploadBtn = document.getElementById('uploadBtn');
    const removeBtn = document.getElementById('removePhotoBtn');
    const profileImage = document.getElementById('profileImage');

    const defaultAvatar = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect fill="%23202222" width="100%" height="100%"/><text x="50%" y="50%" fill="%23ffffff" font-size="80" font-family="Poppins, sans-serif" text-anchor="middle" dominant-baseline="central">👤</text></svg>';

    // Load saved photo
    const saved = localStorage.getItem('profilePhoto');
    profileImage.src = saved || defaultAvatar;

    uploadBtn && uploadBtn.addEventListener('click', () => photoInput && photoInput.click());

    photoInput && photoInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function(ev) {
            profileImage.src = ev.target.result;
            localStorage.setItem('profilePhoto', ev.target.result);
        };
        reader.readAsDataURL(file);
    });

    removeBtn && removeBtn.addEventListener('click', removePhoto);
});

function removePhoto() {
    const profileImage = document.getElementById('profileImage');
    const defaultAvatar = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect fill="%23202222" width="100%" height="100%"/><text x="50%" y="50%" fill="%23ffffff" font-size="80" font-family="Poppins, sans-serif" text-anchor="middle" dominant-baseline="central">👤</text></svg>';
    profileImage.src = defaultAvatar;
    localStorage.removeItem('profilePhoto');
}

const fields = ["name", "phone", "email", "role"];
let isEditing = false;

// Load profile data
function loadProfile() {
    fields.forEach(id => {
        const value = localStorage.getItem(id) || getDefault(id);
        document.getElementById(id).value = value;
    });
}

function getDefault(id) {
    const defaults = {
        name: "User Name",
        phone: "+91 XXXXXXXX",
        email: "user@email.com",
        role: "Employee"
    };
    return defaults[id];
}

// Toggle edit/save
function toggleEdit() {
    isEditing = !isEditing;

    fields.forEach(id => {
        document.getElementById(id).disabled = !isEditing;
    });

    const btn = document.getElementById("editBtn");

    if (isEditing) {
        btn.textContent = "Save";
    } else {
        saveProfile();
        btn.textContent = "Edit";
    }
}

// Save profile
function saveProfile() {
    fields.forEach(id => {
        localStorage.setItem(id, document.getElementById(id).value);
    });
}

// Load on start
loadProfile();
