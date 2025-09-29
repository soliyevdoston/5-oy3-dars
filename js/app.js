const buttonsListEl = document.querySelector(".button-list");
const elList = document.querySelector(".list");

const renderList = (arr) => {
  elList.innerHTML = "";
  arr.forEach((comedy) => {
    const elLi = document.createElement("li");
    elLi.classList.add("card-stil");
    elLi.innerHTML = `
      <b>Id:</b> ${comedy.id}<br>
      <b>Title:</b> ${comedy.title}<br>
      <b>Body:</b> ${comedy.body}<br>
      <b>UserId:</b> ${comedy.userId}<br>
      <b>Author:</b> ${comedy.author}<br>
      <b>Date:</b> ${comedy.date}<br>
      <b>Likes:</b> ${comedy.likes}<br>
      <b>Category:</b> ${comedy.category}<br>
    `;
    elList.append(elLi);
  });
};

const uiKorinish = function (arr) {
  const categories = [...new Set(arr.map(({ category }) => category))];
  buttonsListEl.innerHTML = "";
  categories.forEach((category) => {
    const liEl = document.createElement("li");
    const buttonEl = document.createElement("button");
    buttonEl.type = "button";
    buttonEl.textContent = category;
    buttonEl.addEventListener("click", () => {
      const filtered = arr.filter((item) => item.category === category);
      renderList(filtered);
    });
    liEl.append(buttonEl);
    buttonsListEl.append(liEl);
  });
  renderList(arr);
};
const getData = async () => {
  try {
    const response = await fetch("https://jsonbek.uz/api/posts?style=comedy");
    if (!response.ok) {
      throw new Error("Ma'lumot noto'g'ri kiritilgan");
    }
    const data = await response.json();
    uiKorinish(data);
  } catch (error) {
    console.log(error.message);
  }
};

getData();
