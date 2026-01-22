document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');

    // Only apply effect if navbar exists and we are on a page that supports transparent nav (index/about)
    // We can detect this by checking if the navbar starts with 'navbar-transparent' class in HTML
    if (navbar && navbar.classList.contains('navbar-transparent')) {

        const handleScroll = () => {
            if (window.scrollY > 50) {
                navbar.classList.remove('navbar-transparent', 'navbar-dark'); // navbar-dark maps to white text in BS
                navbar.classList.add('navbar-scrolled', 'navbar-light'); // navbar-light maps to dark text in BS
            } else {
                navbar.classList.add('navbar-transparent', 'navbar-dark');
                navbar.classList.remove('navbar-scrolled', 'navbar-light');
            }
        };

        // Initial check
        handleScroll();

        // Listener
        window.addEventListener('scroll', handleScroll);
    }
});
