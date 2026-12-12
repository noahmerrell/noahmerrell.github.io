function headerTemplate() {
  return `
  <a href="index.html">
    <img class="logo" src="images/#" alt="logo">
  </a>
  <nav>
    <a href="index.html">Home</a>
    <a href="#">Page2</a>
    <a href="#">Page3</a>
  </nav>`;
}

let header = document.querySelector('header');
header.innerHTML = headerTemplate();

function footerTemplate() {
  return `
  <p class="copy">Portfolio &copy; 2026</p>
  <p>Noah Merrell</p>`;
}

let footer = document.querySelector('footer');
footer.innerHTML = footerTemplate();