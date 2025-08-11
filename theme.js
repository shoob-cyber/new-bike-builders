document.addEventListener('DOMContentLoaded', () => {
    const darkModeToggle = document.getElementById('darkModeToggle');
    // Use the theme from localStorage if it's there, otherwise default to 'light'
    const currentTheme = localStorage.getItem('theme') || 'light';

    // This function applies the saved theme to the page
    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        // Sync the checkbox state with the theme
        if (theme === 'dark') {
            darkModeToggle.checked = true;
        } else {
            darkModeToggle.checked = false;
        }
    }

    // Apply the theme when the page first loads
    applyTheme(currentTheme);

    // This adds the "click" listener to your toggle switch
    darkModeToggle.addEventListener('change', () => {
        const newTheme = darkModeToggle.checked ? 'dark' : 'light';
        applyTheme(newTheme);
    });
});