// js/main.js - Version simplifiée
document.addEventListener('DOMContentLoaded', function() {
    // Vérifier si l'utilisateur est connecté
    const isLoggedIn = localStorage.getItem('loggedIn') === 'true';
    const navLinks = document.querySelector('.nav-links');
    
    if (!isLoggedIn) {
        if (navLinks) navLinks.style.display = 'none';
    }
    
    // 1. Navigation mobile
    const menuToggle = document.querySelector('.menu-toggle');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            if (navLinks) navLinks.classList.toggle('active');
        });
    }
    
    // 2. Dark mode
    const darkToggle = document.querySelector('.dark-toggle');
    if (darkToggle) {
        darkToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            this.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
        });
    }
    
    // 3. Bouton "Prendre rendez-vous" (TOUTES LES PAGES)
    document.querySelectorAll('.btn').forEach(btn => {
        if (btn.textContent.includes('Prendre rendez-vous')) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const modal = document.getElementById('booking-modal');
                if (modal) modal.style.display = 'flex';
            });
        }
    });
    
    // 4. Bouton "Créer un compte gratuit" (INDEX.HTML)
    document.querySelectorAll('.btn').forEach(btn => {
        if (btn.textContent.includes('Créer un compte gratuit')) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const modal = document.getElementById('signup-modal');
                if (modal) modal.style.display = 'flex';
            });
        }
    });
    
    // Lien "Se connecter"
    document.querySelectorAll('a[href="#login"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const modal = document.getElementById('login-modal');
            if (modal) modal.style.display = 'flex';
        });
    });
    
    // Lien "S'inscrire"
    document.querySelectorAll('a[href="#signup"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const modal = document.getElementById('signup-modal');
            if (modal) modal.style.display = 'flex';
        });
    });
    
    // 5. Fermer les modals
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.modal').forEach(modal => {
                modal.style.display = 'none';
            });
        });
    });
    
    // 6. Formulaire rendez-vous
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('✅ Rendez-vous pris avec succès ! Nous vous contacterons pour confirmation.');
            this.reset();
            document.getElementById('booking-modal').style.display = 'none';
        });
    }
    
    // 7. Formulaire création de compte
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Vérifier mot de passe
            const password = document.getElementById('signup-password').value;
            const confirm = document.getElementById('signup-confirm-password').value;
            
            if (password !== confirm) {
                alert('❌ Les mots de passe ne correspondent pas.');
                return;
            }
            
            // Marquer comme connecté
            localStorage.setItem('loggedIn', 'true');
            if (navLinks) navLinks.style.display = 'flex';
            
            alert('✅ Compte créé avec succès ! Bienvenue sur SantéPlus.');
            this.reset();
            document.getElementById('signup-modal').style.display = 'none';
            
            // Rediriger vers la page Services
            window.location.href = 'servc.html';
        });
    }
    
    // 8. Formulaire connexion
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulation de connexion (pas de vérification réelle)
            localStorage.setItem('loggedIn', 'true');
            if (navLinks) navLinks.style.display = 'flex';
            
            alert('✅ Connexion réussie ! Bienvenue sur SantéPlus.');
            this.reset();
            document.getElementById('login-modal').style.display = 'none';
            
            // Rediriger vers la page Services
            window.location.href = 'servc.html';
        });
    }
});