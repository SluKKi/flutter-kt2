const nameInput = document.querySelector('#nameInput');
const priceInput = document.querySelector('#priceInput');
const addBtn = document.querySelector('#addBtn');
const products = document.querySelector('#products');

addBtn.onclick = () => {
    if (nameInput.value === '' || priceInput.value === '') {
        alert('Заполните все поля!');
        return;
    }

    const card = document.createElement('div');
    card.innerHTML = `
        <span>${nameInput.value} - ${priceInput.value} руб.</span>
        <button class="del-btn">Удалить</button>
    `;

    card.onclick = () => card.style.backgroundColor = 'lightgreen';

    card.querySelector('.del-btn').onclick = (e) => {
        e.stopPropagation();
        card.remove();
    };

    products.append(card);
    nameInput.value = '';
    priceInput.value = '';
};