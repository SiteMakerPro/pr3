const themeContainer = document.getElementById('themeContainer');
const themeBtn = document.getElementById('themeBtn');

let isDark = false;

themeBtn.addEventListener('click', () => {
	isDark = !isDark;
	themeContainer.classList.toggle('dark');
	themeBtn.textContent = isDark ? 'Светлая тема' : 'Тёмная тема';
});
