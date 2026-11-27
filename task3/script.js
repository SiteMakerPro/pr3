const todoInput = document.getElementById('todoInput');
const todoAddBtn = document.getElementById('todoAddBtn');
const todoList = document.getElementById('todoList');

todoAddBtn.addEventListener('click', () => {
	const text = todoInput.value.trim();
	if (text === '') return;

	const li = document.createElement('li');
	const span = document.createElement('span');
	span.textContent = text;

	const delBtn = document.createElement('button');
	delBtn.textContent = 'Удалить';
	delBtn.addEventListener('click', () => li.remove());

	li.append(span, delBtn);
	todoList.append(li);
	todoInput.value = '';
});
