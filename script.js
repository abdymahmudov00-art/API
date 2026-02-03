const cards = document.querySelector(".cards");

let API = "https://randomuser.me/api/?results=30";

fetch(API)
  .then((res) => res.json())
  .then((data) => {
    let persons = data.results;

    persons
      .sort((a, b) => a.dob.age - b.dob.age)
      .forEach((item) => {
        const card = document.createElement("div");
        card.classList.add("card");

        const img = document.createElement("img");
        img.src = item.picture.large;

        const name = document.createElement("h2");
        name.textContent = `name: ${item.name.first} ${item.name.last}`;

        const age = document.createElement("h3");
        age.textContent = `age: ${item.dob.age}`;

        const email = document.createElement("h3");
        email.textContent = `Email: ${item.email}`;

        card.append(img, name, age, email);
        cards.append(card);
      });
  });
