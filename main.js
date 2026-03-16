let a = { a: 1, b: 2, c: 3 };
localStorage.setItem("data", JSON.stringify(a));

let b = localStorage.getItem("data");
// console.log(localStorage.getItem("data"));//данные сохраняются даже если удалить код

b = JSON.parse(b);

console.log(b);
console.log(b[2]);
console.log(typeof b);

//localStorage.clear; //Чтобы очистить локальное хранилище

//postman установила, зарегалась и изучила немного
//коды состояния посмотрела
