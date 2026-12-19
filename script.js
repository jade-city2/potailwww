// Small interactions for the Potail website.

const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2800);
}

// Trailer button
const trailerButton = document.getElementById('trailer-button');
if (trailerButton) {
    trailerButton.addEventListener('click', () => {
        showToast('The Potail trailer is coming soon.');
    });
}

// Episode watch buttons
document.querySelectorAll('.watch-button').forEach((button) => {
    button.addEventListener('click', () => {
        const episode = button.dataset.episode;
        showToast(`Episode ${episode} will open here once the player is connected.`);
    });
});

// Newsletter signup
const signupForm = document.getElementById('signup-form');
const formMessage = document.getElementById('form-message');

if (signupForm) {
    signupForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const email = new FormData(signupForm).get('email');
        formMessage.textContent = `Thanks! We'll send updates to ${email}.`;
        signupForm.reset();
    });
}

// Subtle header shadow once the page is scrolled
const header = document.querySelector('.site-header');
window.addEventListener(
    'scroll',
    () => {
        header.style.boxShadow = window.scrollY > 8 ? '0 10px 30px rgba(0, 0, 0, 0.35)' : 'none';
    },
    { passive: true }
);
