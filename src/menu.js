export function loadMenu() {
  const content = document.querySelector("#content");

  const menuContainer = document.createElement("div");
  menuContainer.classList.add("tab-section", "menu-section");

  const headline = document.createElement("h1");
  headline.textContent = "Our Wood-Fired Menu";
  menuContainer.appendChild(headline);

  // Grid wrapper for menu cards
  const menuGrid = document.createElement("div");
  menuGrid.classList.add("menu-grid");

  // Menu data stored in an array of objects
  const dishes = [
    {
      name: "Smoked Brisket Platter",
      price: "$24",
      desc: "14-hour oak-smoked beef brisket served with charred corn and house pickles.",
    },
    {
      name: "Ember Smash Burger",
      price: "$16",
      desc: "Double dry-aged chuck patties, smoked cheddar, caramelized onions, and garlic aioli.",
    },
    {
      name: "Fire-Roasted Half Chicken",
      price: "$20",
      desc: "Herb-brined chicken roasted over open flames with rosemary baby potatoes.",
    },
    {
      name: "Charred Ribeye Steak",
      price: "$34",
      desc: "12oz prime ribeye finished with smoked sea salt and roasted bone marrow butter.",
    },
  ];

  // Loop through the array to build each card dynamically
  dishes.forEach((dish) => {
    const card = document.createElement("div");
    card.classList.add("menu-card");

    const cardHeader = document.createElement("div");
    cardHeader.classList.add("menu-card-header");

    const dishName = document.createElement("h2");
    dishName.textContent = dish.name;

    const dishPrice = document.createElement("span");
    dishPrice.classList.add("price");
    dishPrice.textContent = dish.price;

    const dishDesc = document.createElement("p");
    dishDesc.textContent = dish.desc;

    cardHeader.appendChild(dishName);
    cardHeader.appendChild(dishPrice);
    card.appendChild(cardHeader);
    card.appendChild(dishDesc);

    menuGrid.appendChild(card);
  });

  menuContainer.appendChild(menuGrid);
  content.appendChild(menuContainer);
}