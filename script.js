console.log('Сайт запущен!');

const user = {
    name:"Турист",
    age: 17,
    skills: ["HTML", "CSS", "JS"],
    isStudent: true
};

console.log(user.name);

function getGreeting() {
    const hour = new Date().getHours();

    const greeting = document.querySelector('h1');
    if (hour <6 || hour >= 22) {
        greeting.textContent = 'Доброй ночи, Турист!';
    } else if (hour < 12){
        greeting.textContent = 'Доброе утро, Турист!';
    } else if (hour < 18){
        greeting.textContent = 'Добрый день, Турист!';
    } else {
        greeting.textContent = 'Добрый вечер, Турист!';
    }
    return greeting;
}

const message = getGreeting();
console.log(message);

const projects = [
    {
        title: "Лендинг кофейни",
        desc: "Однострочный сайт с формой заказа.",
        img: "img/project1.jpg"
    },
    {
        title: "Калькулятор калорий",
        desc: "Приложение для подсчета БЖУ.",
        img: "img/project2.jpg"
    }
];

const grid = document.querySelector('.projects-grid');

projects.forEach(project => {
    const card = document.createElement('article');
    card.classList.add('project-card');

    const img = document.createElement('img');
    img.src = project.img;
    img.alt = project.title;

    const h3 = document.createElement('h3');
    h3.textContent = project.title;

    const p = document.createElement('p');
    p.textContent = project.desc;

    card.append(img, h3, p);
    grid.appendChild(card);
})

const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    if(body.classList.contains('dark-theme')){
        toggleBtn.textContent = '☀️';
    } else {
        toggleBtn.textContent = '🌙';
    }
})

const form = document.querySelector('form');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const userName = document.getElementById('user-name').value;
    const userEmail = document.getElementById('user-email').value;
    const theme = document.getElementById('user-theme').value;
    const message = document.getElementById('user-message').value;

    const formData = {
        name: userName,
        email: userEmail,
        theme: theme,
        message: message
    };

    console.log('Данные формы:', formData);

    alert('Спасибо, ' + userName + '! Ваше сообщение отправлено.');

    form.reset();
});