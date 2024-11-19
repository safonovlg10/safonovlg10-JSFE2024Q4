const body = document.body;
const headerBurger = document.querySelector('.header-burger');
const navMenu = document.querySelector('.header-nav-berger');
const headerNavList = document.querySelector('.header-nav-list');
const headerNavBergerList = document.querySelector('.header-nav-berger__list');
// console.log(headerBurger.children[0]);

// burger menu
// console.log(headerNavList.children[0].classList, headerNavBergerList);
for (let i = 0; i < headerNavList.children.length; i++) {
    //  console.log(headerNavList.children[i]);
    headerNavList.children[i].addEventListener('click', () => {
        console.log(headerNavList.children[i].classList);
        headerNavList.children[i].classList.add('header-nav-item-link-active');
        headerNavBergerList.children[i].classList.add('header-nav-item-link-active');
    })
    
}
function handleBurgerMenu(){
    headerBurger.children[0].classList.toggle('header-nav-rotate-line-first')
    headerBurger.children[1].classList.toggle('header-nav-rotate-line-second')
    navMenu.classList.toggle('disable-burger-menu');
    body.classList.toggle('disableScroll');
}

// overlayWindow.addEventListener('click', handleBurgerMenu);
headerBurger.addEventListener('click', handleBurgerMenu);