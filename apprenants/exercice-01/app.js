const items = ["Pain", "Lait", "Pommes"];

const form = document.querySelector("#item-form");
const input = document.querySelector("#item-name");
const error = document.querySelector("#error");
const list = document.querySelector("#item-list");

function renderList() {
  list.replaceChildren();
  for (const item of items) {
    const li = document.createElement("li");
    li.textContent = item;
    list.append(li);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = input.value.trim();

  if (name === "") {
    error.textContent = "Saisissez un article.";
    return;
  }

  error.textContent = "";
  items.push(name);
  input.value = "";
  renderList();
});

renderList();
