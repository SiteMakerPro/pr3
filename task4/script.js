const fruitSearch = document.getElementById('fruitSearch');
const fruitCards = document.querySelectorAll('#fruitCards .card');

fruitSearch.addEventListener('input', () => {
	const query = fruitSearch.value.trim().toLowerCase();
	fruitCards.forEach((card) => {
		const name = card.textContent.toLowerCase();
		card.classList.toggle('hidden', !name.includes(query));
	});
});
