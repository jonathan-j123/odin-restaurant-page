import "./styles.css";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js";

const content = document.querySelector("#content");
const navButtons = document.querySelectorAll(".nav-btn");
const homeBtn = document.querySelector("#home-btn");
const menuBtn = document.querySelector("#menu-btn");
const aboutBtn = document.querySelector("#about-btn");

// Helper function to clear the screen and highlight the clicked button
function switchTab(activeButton, loadFunction) {
  content.textContent = ""; // Wipes all current child elements inside #content

  navButtons.forEach((btn) => btn.classList.remove("active"));
  activeButton.classList.add("active");

  loadFunction(); // Calls loadHome(), loadMenu(), or loadAbout()
}

// Event Listeners
homeBtn.addEventListener("click", () => switchTab(homeBtn, loadHome));
menuBtn.addEventListener("click", () => switchTab(menuBtn, loadMenu));
aboutBtn.addEventListener("click", () => switchTab(aboutBtn, loadAbout));

// Initial page load
loadHome();