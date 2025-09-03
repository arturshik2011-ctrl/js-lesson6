import { pizzasArray } from "./pizzasArray.js";

const usersHTML = document.querySelector(".users");
const pizzasHTML = document.querySelector(".pizzas");

const usersArray = [
  {
    id: 1,
    name: "Nazbyike",
  },
  {
    id: 2,
    name: "Umar",
  },
  {
    id: 3,
    name: "Akmat",
  },
  {
    id: 4,
    name: "Amir",
  },
  {
    id: 5,
    name: "Artur",
  },
  {
    id: 6,
    name: "Nurel",
  },
];

function renderUsers(users) {
  return users.map((user) => {
    const checklsEvenUsers = user.id % 2 === 0 ? "even" : "odd";
    return `
            <li class="user ${checklsEvenUsers}">${user.name}</li>
        `;
  });
}

let renderHTML = renderUsers(usersArray);

usersHTML.innerHTML = renderHTML.join("");

// let pizzasArray = [];

function renderPizzas(pizzas) {
  return pizzas.map((pizza) => {
    return `
      <li class="pizza">
      <img src="${pizza.Image}" alt="pizza image" />
      <h2 calss="title">${pizza.title}</h2>
      <p class="ing">${pizza.ing}</p>
      <div class="pizza-bottom">
      <span class="price">от ${pizza.price} сом</span>
      <button calss="button">VYBRAT</button>
      </div>
      </li>
      `;
  });
}

let renderPizzaHTML = renderPizzas(pizzasArray);
pizzasHTML.innerHTML = renderPizzaHTML.join("");
