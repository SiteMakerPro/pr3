const selectList = document.getElementById('selectList');
const selectedInfo = document.getElementById('selectedInfo');

selectList.addEventListener('click', (event) => {
	const li = event.target.closest('li');
	if (!li) return;

	selectList.querySelectorAll('li').forEach((item) => {
		item.classList.remove('selected');
	});

	li.classList.add('selected');
	selectedInfo.textContent = `Выбрано: ${li.textContent}`;
});
