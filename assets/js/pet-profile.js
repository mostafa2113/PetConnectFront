document.addEventListener('DOMContentLoaded', () => {
    const menuLinks = document.querySelectorAll('.menu-list a');
    const contentSections = document.querySelectorAll('.content-section');

    menuLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();

            // Deactivate all links
            menuLinks.forEach(link => link.classList.remove('is-active'));

            // Hide all content sections
            contentSections.forEach(section => section.style.display = 'none');

            // Activate the clicked link
            link.classList.add('is-active');

            // Show the corresponding content section
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.style.display = 'block';
            }
        });
    });
});
