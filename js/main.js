const headerBtn = document.querySelector(".header-btn");
const navbar = document.querySelector(".navbars");
const elRegister = document.querySelector(".header-btnss");
const elRegisters = document.querySelector(".header-btns");
const wrcLearnMore = document.querySelector(".box-box_btn");
const f1Btn = document.querySelector(".fbir-btn");
const feBtn = document.querySelector(".fe-btn");
const wecBtn = document.querySelector(".wec-btn");
const gtBtn = document.querySelector(".gt-btn");
const motoBtn = document.querySelector(".fbir-btn");

headerBtn.addEventListener("click", () => {
  navbar.classList.toggle("open");
  headerBtn.classList.toggle("close-btn");
});

elRegister.addEventListener("click", function () {
  window.location.replace("./register.html");
});
elRegisters.addEventListener("click", function () {
  window.location.replace("./register.html");
});
wrcLearnMore.addEventListener("click", function () {
  window.location.replace(
    "https://en.wikipedia.org/wiki/World_Rally_Championship",
  );
});

f1Btn.addEventListener("click", (evt) => {
  window.location.replace("https://formula-1-muslim.netlify.app/");
});

feBtn.addEventListener("click", (evt) => {
  window.location.replace("https://formula-e-muslim.netlify.app/");
});

wecBtn.addEventListener("click", (evt) => {
  window.location.replace("https://wec-muslim.netlify.app/");
});

gtBtn.addEventListener("click", (evt) => {
  window.location.replace("https://gt3-muslim.netlify.app/");
});

motoBtn.addEventListener("click", (evt) => {
  window.location.replace("https://food-delivery-about-muslim.netlify.app/");
});
