document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('themeBtn');
    const htmlEl = document.documentElement;
    const infoModal = document.getElementById('infoModal');
    const modalTitle = document.getElementById('mTitle');

    // 1. Tungi va Kunduzgi rejimni boshqarish
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const isDark = htmlEl.getAttribute('data-theme') === 'dark';
            const nextTheme = isDark ? 'light' : 'dark';
            
            htmlEl.setAttribute('data-theme', nextTheme);
            themeBtn.textContent = isDark ? '🌙 Tungi' : '☀️ Kunduzgi';
        });
    }

    // 2. Bildirishnoma oynasini (Modal) ochish funksiyasi
    window.openModal = function(versionName) {
        if (modalTitle && infoModal) {
            modalTitle.textContent = versionName + ' — Tez orada joylanadi';
            infoModal.classList.add('open');
        }
    };

    // 3. Modal oynani tashqi qismiga bosganda yopish
    window.closeModal = function(event) {
        if (event.target === infoModal) {
            infoModal.classList.remove('open');
        }
    };

    // 4. Klaviatura orqali 'Escape' bosilganda modalni yopish
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && infoModal && infoModal.classList.contains('open')) {
            infoModal.classList.remove('open');
        }
    });
});
