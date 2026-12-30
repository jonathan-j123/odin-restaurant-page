export function loadHome() {
  const content = document.querySelector("#content");

  // Create main wrapper for the Home tab
  const homeContainer = document.createElement("div");
  homeContainer.classList.add("tab-section", "home-section");

  // 1. Headline
  const headline = document.createElement("h1");
  headline.textContent = "The Odin Ember Grill";

  // 2. Tagline / Description
  const description = document.createElement("p");
  description.textContent =
    "Wood-fired steaks, artisan burgers, and slow-smoked ribs crafted from scratch every single day.";

  // 3. Hours Card
  const hoursBox = document.createElement("div");
  hoursBox.classList.add("info-card");

  const hoursTitle = document.createElement("h2");
  hoursTitle.textContent = "Opening Hours";

  const hoursText = document.createElement("p");
  hoursText.textContent = "Mon – Sun: 11:00 AM – 10:00 PM";

  hoursBox.appendChild(hoursTitle);
  hoursBox.appendChild(hoursText);

  // Assemble everything into homeContainer, then attach to #content
  homeContainer.appendChild(headline);
  homeContainer.appendChild(description);
  homeContainer.appendChild(hoursBox);

  content.appendChild(homeContainer);
}