const charInput = document.getElementById('charInput');
const charCounter = document.getElementById('charCounter');

charInput.addEventListener('input', () => {
	const len = charInput.value.length;
	charCounter.textContent = `Введено: ${len} / 100`;
	charCounter.classList.toggle('over', len > 100);
});
