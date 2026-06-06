const container = document.querySelector(".container");
container.style.width = "100%";
container.style.maxWidth = "1540px";
container.style.margin = "0 auto";

const header = document.querySelector("header");
header.style.display = "flex";
header.style.alignContent = "center";
header.style.justifyContent = "space-between";
header.style.alignItems = "center";
header.style.padding = "25px 150px";

const headerLogo = document.querySelector("#header__logo");
headerLogo.style.display = "flex";
headerLogo.style.alignItems = "center";
headerLogo.style.gap = "10px";

const navLinks = document.getElementById("nav__links");
if (navLinks) {
  navLinks.style.display = "flex";
  navLinks.style.gap = "30px";
  navLinks.style.alignItems = "center";
}

const navLinksLink = document.querySelectorAll("#nav__links--link");
navLinksLink.forEach((link) => {
  link.style.color = "#000";
  link.style.fontSize = "15px";
  link.style.fontWeight = "400";
  link.style.color = "#666666";
});

const navButton = document.querySelector("#nav__button");
navButton.style.padding = "10px 25px";
navButton.style.backgroundColor = "#000";
navButton.style.color = "#fff";
navButton.style.border = "none";
navButton.style.borderRadius = "5px";
navButton.style.cursor = "pointer";

const heroTextBtn = document.querySelector("#hero__text--btn");

heroTextBtn.style.padding = "10px 25px";
heroTextBtn.style.backgroundColor = "#000";
heroTextBtn.style.color = "#fff";
heroTextBtn.style.border = "none";
heroTextBtn.style.borderRadius = "5px";
heroTextBtn.style.cursor = "pointer";

const heroTextBtn2 = document.querySelector("#hero__text--btn2");

heroTextBtn2.style.padding = "10px 25px";
heroTextBtn2.style.backgroundColor = "#000";
heroTextBtn2.style.color = "#fff";
heroTextBtn2.style.border = "none";
heroTextBtn2.style.borderRadius = "5px";
heroTextBtn2.style.cursor = "pointer";

const hero = document.querySelector("#hero");

hero.style.width = "1168px";
hero.style.height = "444px";
hero.style.display = "flex";
hero.style.justifyContent = "space-between";
hero.style.padding = "25px 78px";
hero.style.margin = "100px 176px";
hero.style.gap = "200px";
hero.style.marginBottom = "129px";

const img = document.querySelector("#hero__img");
img.style.marginBottom = "11px";

const heroTextTitle = document.querySelector("#hero__text--title");

heroTextTitle.style.fontSize = "54px";
heroTextTitle.style.marginBottom = "18px";

const heroTextSubtitle = document.querySelector("#hero__text--subtitle");

heroTextSubtitle.style.fontSize = "20px";
heroTextSubtitle.style.color = "#222222";
heroTextSubtitle.style.marginBottom = "20px";

const products = document.querySelector("#products");
products.style.width = "100%";
products.style.height = "1338px";
products.style.backgroundColor = "#222222";

const productsSpan = document.querySelector("#products__span");
productsSpan.style.fontSize = "25px";
productsSpan.style.color = "#FFFFFF";
productsSpan.style.textAlign = "center";

let products__text = document.querySelector(".products__text");

products__text.style.width = "100%";
products__text.style.textAlign = "center";
products__text.style.paddingTop = "50px";
products__text.style.marginBottom = "5px";

const productsTitle = document.querySelector("#products__title");
productsTitle.style.fontSize = "45px";
productsTitle.style.fontWeight = "400";
productsTitle.style.width = "695px";
productsTitle.style.color = "#FFFFFF";
productsTitle.style.margin = "0 auto";

const productsContainer = document.querySelector("#products__container");
productsContainer.style.width = "1168px";
productsContainer.style.height = "995px";
productsContainer.style.margin = "100px 130px";
productsContainer.style.display = "flex";
productsContainer.style.flexWrap = "wrap";
productsContainer.style.gap = "15.5px";

const productsContainerBox = document.querySelectorAll(
  "#products__container--box",
);
productsContainerBox.forEach((box) => {
  box.style.width = "379px";
  box.style.height = "490px";
  box.style.backgroundColor = "#FFFFFF";
  box.style.borderRadius = "20px";
  box.style.padding = "40px";
});

const boxImg = document.querySelectorAll("#box__img");

boxImg.forEach((img) => {
  img.style.marginLeft = "66px";
  img.style.marginBottom = "35px";
});

const boxTitle = document.querySelectorAll("#box__title");

boxTitle.forEach((title) => {
  title.style.fontSize = "24px";
  title.style.color = "#0278ED";
  title.style.fontWeight = "400";
  title.style.textAlign = "center";
  title.style.marginBottom = "11px";
});

const boxSubtitle = document.querySelectorAll("#box__subtitle");

boxSubtitle.forEach((subtitle) => {
  subtitle.style.fontSize = "15px";
  subtitle.style.fontWeight = "400";
  subtitle.style.textAlign = "center";
  subtitle.style.color = "#222222";
});
