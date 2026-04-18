function setTheme(bgColor, textColor, isDark = true) {
    const root = document.documentElement;

    // set base colors

    root.style.setProperty('--bg-color', bgColor);
    root.style.setProperty('--text-color', textColor);

    // trusting the isDark 

    if(isDark) {
        // dark mode styles
        root.style.setProperty('--button-bg', '#fff');
        root.style.setProperty('--button-text', '#111');
        root.style.setProperty('--card-color', 'rgba(255,255,255,0.08)');
    }else {
        // Light mode styles
        root.style.setProperty('--button-bg', '#111');
        root.style.setProperty('--button-text', '#fff');
        root.style.setProperty('--card-color', 'rgba(0,0,0,0.06)');

    }
}