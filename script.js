document.querySelectorAll('.card').forEach((card) => {
    const toggle = () => card.classList.toggle('flipped');

    card.addEventListener('click', toggle);
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
        }
    });
});
