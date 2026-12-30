export function loadAbout() {
  const content = document.querySelector("#content");

  const aboutContainer = document.createElement("div");
  aboutContainer.classList.add("tab-section", "about-section");

  const headline = document.createElement("h1");
  headline.textContent = "About The Odin Ember Grill";

  const story = document.createElement("p");
  story.textContent =
    "Founded by pitmasters who believe real flavor takes time, we cook exclusively over seasoned white oak and fruitwood. No shortcuts, no gas grills—just fire, smoke, and locally sourced ingredients.";

  // Contact Info Card
  const contactBox = document.createElement("div");
  contactBox.classList.add("info-card");

  const contactTitle = document.createElement("h2");
  contactTitle.textContent = "Visit or Contact Us";

  const phone = document.createElement("p");
  phone.textContent = "Phone: (555) 234-5678";

  const email = document.createElement("p");
  email.textContent = "Email: hello@odinembergrill.com";

  const address = document.createElement("p");
  address.textContent = "Location: 742 Evergreen Terrace, Valhalla District";

  contactBox.appendChild(contactTitle);
  contactBox.appendChild(phone);
  contactBox.appendChild(email);
  contactBox.appendChild(address);

  aboutContainer.appendChild(headline);
  aboutContainer.appendChild(story);
  aboutContainer.appendChild(contactBox);

  content.appendChild(aboutContainer);
}
