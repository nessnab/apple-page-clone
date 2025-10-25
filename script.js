// Search toggle

const toggleBtn = document.getElementById('search-toggle');
const searchBox = document.getElementById('search-box');

toggleBtn.addEventListener('click', () => {
  searchBox.classList.toggle('active');
});

// Menu toggle

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  // const logo = document.querySelector('.logo');
  const search = document.querySelector('.search');

  const navbar = document.querySelector('.navbar');

  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navbar.classList.toggle('active');
    search.classList.toggle('active');
    toggle.classList.toggle('active');
  });
});