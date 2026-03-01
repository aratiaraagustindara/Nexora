document.addEventListener("DOMContentLoaded", function () {
    // 1. Deklarasi Semua Variabel (Kelompokkan agar rapi)
    const menuIcon = document.querySelector('#menu-icon');
    const navigation = document.querySelector('.navigation');
    const wrapper = document.querySelector('.wrapper');
    const loginLink = document.querySelector('.login-link');
    const registerLink = document.querySelector('.register-link');
    const btnPopup = document.querySelector('.btnLogin-popup');
    const iconClose = document.querySelector('.icon-close');

    // 2. Event untuk Navbar Mobile (Hamburger)
    if (menuIcon && navigation) {
        menuIcon.onclick = () => {
            navigation.classList.toggle('active');
        };
    }

    // 3. Event untuk Popup Login/Register
    if (btnPopup) {
        btnPopup.addEventListener('click', () => {
            // Hanya muncul popup kalau layarnya di atas 768px (Laptop/Tablet)
            if (window.innerWidth > 768) {
                wrapper.classList.add('active-popup');
                navigation.classList.remove('active'); // Tutup menu mobile
            }
        });
    }


    if (iconClose) {
        iconClose.addEventListener('click', () => {
            wrapper.classList.remove('active-popup');
        });
    }

    // 4. Event untuk Pindah Form (Switch Login ke Register)
    if (registerLink) {
        registerLink.addEventListener('click', () => {
            wrapper.classList.add('active');
        });
    }

    if (loginLink) {
        loginLink.addEventListener('click', () => {
            wrapper.classList.remove('active');
        });
    }
});