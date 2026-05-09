const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.querySelector(".theme-icon");

// 0. Add Interactive Background Elements
function createBlobs() {
    const blob1 = document.createElement('div');
    blob1.className = 'bg-blob blob-1';
    const blob2 = document.createElement('div');
    blob2.className = 'bg-blob blob-2';
    document.body.prepend(blob1, blob2);
}
createBlobs();

// 0.1 Create Loader Particles
function createParticles() {
    const container = document.querySelector('.loader-overlay');
    const particleCount = 20;
    const particleContainer = document.createElement('div');
    particleContainer.className = 'loader-particles';
    
    for(let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = Math.random() * 100 + '%';
        p.style.setProperty('--tw', (Math.random() - 0.5) * 200 + 'px');
        p.style.setProperty('--th', (Math.random() - 0.5) * 200 + 'px');
        p.style.animationDelay = Math.random() * 3 + 's';
        particleContainer.appendChild(p);
    }
    container.appendChild(particleContainer);
}

// 1. Loading sequence
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    const appContainer = document.getElementById("app");
    createParticles();

    // Memberikan waktu bagi animasi progress line (2.5 detik)
    setTimeout(() => {
        loader.classList.add("fade-out");
        
        // Munculkan konten utama setelah loader mulai menghilang
        setTimeout(() => {
            loader.style.display = "none";
            if(appContainer) appContainer.classList.remove("hidden");
            
            // Trigger opacity main content
            setTimeout(() => {
                if(appContainer) {
                    appContainer.style.opacity = "1";
                    appContainer.style.transform = "translateY(0)";
                }
            }, 50);
        }, 1000); // Sinkron dengan transition CSS loader (1s)
    }, 3000);
});

// 2. Theme Logic
const currentTheme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", currentTheme);
themeToggle.checked = currentTheme === "dark";
themeIcon.textContent = currentTheme === "dark" ? "🌙" : "☀️";

themeToggle.addEventListener("change", () => {
    const theme = themeToggle.checked ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    themeIcon.textContent = theme === "dark" ? "🌙" : "☀️";
});

// 3. Navigation Logic
function swapForm(type) {
    const forms = document.querySelectorAll(".auth-form");
    const title = document.getElementById("title");
    const subtitle = document.getElementById("subtitle");
    const footer = document.getElementById("footer-text");

    // Sembunyikan semua form terlebih dahulu
    forms.forEach(f => f.classList.remove("active"));

    // Tampilkan form yang dituju
    const target = document.getElementById(`${type}-form`);
    target.classList.add("active");

    // Update teks konten
    if (type === 'register') {
        title.innerHTML = `Daftar <span>Akun</span>`;
        subtitle.textContent = "Mari bergabung dalam perjalanan sehat ini";
        footer.innerHTML = `Sudah punya akun?&nbsp;<a href="javascript:void(0)" onclick="swapForm('login')">Masuk</a>`;
    } 
    else if (type === 'forgot') {
        title.innerHTML = `Lupa <span>Sandi</span>`;
        subtitle.textContent = "Tenang, kami bantu pulihkan akunmu";
        footer.innerHTML = `<a href="javascript:void(0)" onclick="swapForm('login')">Kembali Login</a>`;
    } 
    else {
        title.innerHTML = `Nutri<span>Life</span>`;
        subtitle.textContent = "Awali langkah sehatmu hari ini";
        footer.innerHTML = `Belum punya akun?&nbsp;<a href="javascript:void(0)" onclick="swapForm('register')">Daftar</a>`;
    }
}