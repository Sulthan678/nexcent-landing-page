const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});


const navbar = document.querySelector(".navbar");

const clientsSection = document.querySelector("#clients");


window.addEventListener("scroll", () => {

  const clientsTop = clientsSection.offsetTop;

  if(window.scrollY >= clientsTop){

    navbar.classList.add("sticky");

  }else{

    navbar.classList.remove("sticky");

  }

});