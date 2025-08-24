const scrollup = document.querySelector(".scroll-up");

window.addEventListener
("scroll", () => {
  if (window.scrollY > 500) {
    scrollup.classList.add
    ("scroll-up-active");

  } else {
    scrollup.classList.remove
    ("scroll-active");
    
  }
  console.log(window.scrollY);
});