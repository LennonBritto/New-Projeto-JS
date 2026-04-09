const list = document.querySelector("ul");
const buttonShowAll = document.querySelector(".showAll");
const buttonMapAll = document.querySelector(".map-All");
const buttonSumAll = document.querySelector(".sum-All");
const buttonFilterVegan = document.querySelector(".filter-Vegan");

function formatCurrency(value) {
  const newValue = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return newValue;
}

function showAll(productsArray) {
  let myLi = "";

  productsArray.forEach((product) => {
    myLi += `
            <li>
                <img src="${product.src}">
                <p>${product.name}</p>
                <p class="price">${formatCurrency(product.price)}</p>
            </li>
        `;
  });

  list.innerHTML = myLi;
}

function mapAllItems() {
  const newPrices = menuOptions.map((product) => ({
    ...product,
    price: product.price * 0.9, // dar 10% de desconto
  }));

  showAll(newPrices);
}

function sumAllItems() {
  const totalValue = menuOptions.reduce((acc, curr) => acc + curr.price, 0);

  list.innerHTML = `
    <li>
        <p>O valor total dos Produtos é: ${formatCurrency(totalValue)}</p>
    </li>
    `;
}

function filterVeganItems() {
  const veganProducts = menuOptions.filter((product) => product.vegan === true);

  showAll(veganProducts);
}

buttonShowAll.addEventListener("click", () => showAll(menuOptions));
buttonMapAll.addEventListener("click", mapAllItems);
buttonSumAll.addEventListener("click", sumAllItems);
buttonFilterVegan.addEventListener("click", filterVeganItems);
