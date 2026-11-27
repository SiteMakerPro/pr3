const validForm = document.getElementById('validForm');
const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const formSuccess = document.getElementById('formSuccess');

validForm.addEventListener('submit', (event) => {
	event.preventDefault();

	nameError.textContent = '';
	emailError.textContent = '';
	formSuccess.textContent = '';

	let valid = true;

	const name = nameInput.value.trim();
	const email = emailInput.value.trim();

	if (name === '') {
		nameError.textContent = 'Имя не может быть пустым';
		valid = false;
	}

	if (!(email.includes('@') && email.includes('.'))) {
		emailError.textContent = 'Email должен содержать @ и точку';
		valid = false;
	}

	if (valid) {
		formSuccess.textContent = 'Успешно';
		validForm.reset();
	}
});
