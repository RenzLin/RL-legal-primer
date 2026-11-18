window.addEventListener('pageshow', () => {
    document.querySelectorAll('details.policy-dropdown').forEach(dropdown => {
        dropdown.removeAttribute('open');
    });
});

window.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('legal-disclaimer-modal');
    const acceptBtn = document.getElementById('accept-disclaimer-btn');

    if (modal && !sessionStorage.getItem('disclaimerAccepted')) {
        modal.showModal();
    }

    if (acceptBtn) {
        acceptBtn.addEventListener('click', () => {
            sessionStorage.setItem('disclaimerAccepted', 'true');
            modal.close();
        });
    }
});