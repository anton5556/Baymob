const Auth = {
    isAuthenticated: () => {
        return localStorage.getItem('baymob_admin_logged_in') === 'true';
    },

    login: (username, password) => {
        // Hardcoded simulation for demo
        if (username === 'admin' && password === 'admin123') {
            localStorage.setItem('baymob_admin_logged_in', 'true');
            return true;
        }
        return false;
    },

    logout: () => {
        localStorage.removeItem('baymob_admin_logged_in');
        window.location.reload();
    }
};
