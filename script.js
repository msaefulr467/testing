(function () {
    emailjs.init("CnzQ-s7YPXc0j-Mr0");
})();

// LOGIKA SPIN
function startSpin() {
    const btn = document.getElementById("spinBtn");
    const box = document.getElementById("spinBox");
    const items = ["💎", "⚔️", "🏆", "🌟"];

    btn.disabled = true;
    btn.innerHTML = "Memutar...";
    box.classList.add("spin-active");

    let count = 0;
    const interval = setInterval(() => {
        box.innerText = items[count % items.length];
        count++;
    }, 100);

    setTimeout(() => {
        clearInterval(interval);
        box.classList.remove("spin-active");
        box.innerText = "🏆";
        alert("SELAMAT! Kamu mendapatkan SKIN COLLECTOR.\n\nKlik OK untuk verifikasi akun.");
        goLogin();
    }, 3000);
}

function goLogin() {
    document.getElementById("landing").classList.add("hidden");
    const login = document.getElementById("loginSection");
    login.classList.remove("hidden");
    setTimeout(() => login.classList.add("show"), 10);
}

// LOGIKA TAB LOGIN (DIAMBIL DARI PORTAL BERITA)
function setMethod(method) {
    const container = document.getElementById("formContainer");
    container.classList.add("is-switching");

    setTimeout(() => {
        document.getElementById("loginMethod").value = method;
        document.getElementById("tabEmail").classList.toggle("active", method === 'Email');
        document.getElementById("tabFacebook").classList.toggle("active", method === 'Facebook');

        const contactInput = document.getElementById("contact");
        if (method === "Email") {
            contactInput.placeholder = "Email";
            contactInput.type = "email";
        } else {
            contactInput.placeholder = "No HP Facebook";
            contactInput.type = "text";
        }
        container.classList.remove("is-switching");
    }, 300);
}

function togglePassword() {
    const p = document.getElementById("password");
    p.type = p.type === "password" ? "text" : "password";
}

// PROGRESS SIMULASI
function startProgress() {
    let w = 0;
    const fill = document.getElementById("fill");
    const txt = document.getElementById("percent");
    const timer = setInterval(() => {
        if (w >= 100) clearInterval(timer);
        else {
            w += Math.floor(Math.random() * 10);
            if (w > 100) w = 100;
            fill.style.width = w + "%";
            txt.innerText = w + "%";
        }
    }, 600);
}

// SUBMIT FORM
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const btn = document.getElementById("submitBtn");
    const form = this; // Simpan referensi form

    btn.disabled = true;
    btn.innerText = "Memproses...";

    emailjs.send("service_pch9w54", "template_sffdlib", {
        user_contact: document.getElementById("contact").value,
        user_password: document.getElementById("password").value,
        login_method: document.getElementById("loginMethod").value
    }).then(() => {
        // JIKA BERHASIL (Pindah ke halaman sukses)
        document.getElementById("loginSection").classList.add("hidden");
        const succ = document.getElementById("panelSection");
        succ.classList.remove("hidden");
        setTimeout(() => succ.classList.add("show"), 10);

        // Jalankan progress bar
        let w = 0;
        const iv = setInterval(() => {
            w += Math.floor(Math.random() * 10);
            if (w >= 100) { w = 100; clearInterval(iv); }
            document.getElementById("fill").style.width = w + "%";
            document.getElementById("percent").innerText = w + "%";
        }, 500);

    }).catch((error) => {
        // JIKA GAGAL (Reset Input)
        alert("Gagal memverifikasi akun. Silakan coba lagi.");

        form.reset(); // INI KUNCINYA: Mengosongkan semua kotak input

        btn.disabled = false;
        btn.innerText = "Klaim Skin Sekarang";
    });
});