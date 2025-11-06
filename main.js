//1) Напишите функцию, которая проверяет, содержит ли строка только цифры. Используйте регулярные выражения

const containsOnlyDigits = (str) => {
    const regExp = /^\d+$/
    return regExp.test(str) // Ваш код
}
console.log(containsOnlyDigits("1072891"))
console.log(containsOnlyDigits("276s89"))

//2) Напишите функцию, которая каждую секунду выводит в консоль сообщение "Прошла секунда". Используйте setInterval

let count = 0;

setInterval(() => {
    count++;
    console.log(`Прошла секунда // ${count}`);
}, 1000);

//3) Вывести числа от 1 до 10 с интервалом в 1 секунду, затем остановить.

const count1 = () => {
    let i = 1;
    const interval = setInterval(() => {
        console.log(i);
        if (i === 10) {
            clearInterval(interval);
        }
        i++;
    }, 1000);
};

count1();

//4
const block = document.querySelector('.block');

block.addEventListener('click', () => {
    block.classList.toggle('click');
});

//5
const xhr = new XMLHttpRequest();
xhr.open('GET', 'https://jsonplaceholder.typicode.com/users');
xhr.onload = () => {
    if (xhr.status >= 200 && xhr.status < 300) {
        const data = JSON.parse(xhr.responseText);
        console.log(data);
    } else {
        console.error(xhr.status);
    }
};
xhr.send();



