let index = 0;
const images = document.querySelectorAll(".carousel-container img");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

function showImage(i) {
    images.forEach(img => img.classList.remove("active"));
    images[i].classList.add("active");
}

prevBtn.addEventListener("click", () => {
    index = (index - 1 + images.length) % images.length;
    showImage(index);
});

nextBtn.addEventListener("click", () => {
    index = (index + 1) % images.length;
    showImage(index);
});

// Auto-play
setInterval(() => {
    index = (index + 1) % images.length;
    showImage(index);
}, 5000);

const loginModal = document.getElementById("loginModal");
const registerModal = document.getElementById("registerModal");

const openLogin = document.getElementById("openLogin");
const closeLogin = document.getElementById("closeLogin");

const openRegister = document.getElementById("openRegister");
const closeRegister = document.getElementById("closeRegister");

const backToLogin = document.getElementById("backToLogin");

// Abrir login
openLogin.addEventListener("click", () => {
    loginModal.style.display = "block";
});

// Cerrar login
closeLogin.addEventListener("click", () => {
    loginModal.style.display = "none";
});

// Abrir registro desde login
openRegister.addEventListener("click", () => {
    loginModal.style.display = "none";
    registerModal.style.display = "block";
});

// Cerrar registro
closeRegister.addEventListener("click", () => {
    registerModal.style.display = "none";
});

// Volver al login desde registro
backToLogin.addEventListener("click", () => {
    registerModal.style.display = "none";
    loginModal.style.display = "block";
});

// Cerrar modales si se hace clic fuera de ellos
window.addEventListener("click", (e) => {
    if (e.target === loginModal) {
        loginModal.style.display = "none";
    }
    if (e.target === registerModal) {
        registerModal.style.display = "none";
    }
});

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const pass = document.getElementById("password").value;
    const confirmPass = document.getElementById("confirmPassword").value;

    if (pass !== confirmPass) {
        alert("Las contraseñas no coinciden ❌");
        return;
    }

    // Aquí iría la validación de usuario único en backend
    alert("Cuenta creada con éxito 🎉");
    registerModal.style.display = "none";
    loginModal.style.display = "block";
});