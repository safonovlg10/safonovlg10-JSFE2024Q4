const paramsUrl = (new URL(document.location)).searchParams;
const body = document.body;
const headerBurger = document.querySelector('.header-burger');
const navMenu = document.querySelector('.header-nav-berger');
const headerNavList = document.querySelector('.header-nav-list');
const headerNavBergerList = document.querySelector('.header-nav-berger__list');

window.addEventListener(`resize`, () => {
    let windowWidth = checkWindowWidth();
    if(windowWidth > 768){
        handleBurgerMenu();
    }
}, false);

function checkWindowWidth(){
    return window.innerWidth;
}
// burger menu

if(paramsUrl.get('link') != null){
    const linkItem = paramsUrl.get('link');
    removeActiveClass(headerNavList, headerNavBergerList);
    headerNavList.children[linkItem - 1].classList.add('header-nav-item-link-active');
    headerNavBergerList.children[linkItem - 1].classList.add('header-nav-item-link-active');
}
function setEvenNavLinks(navList, crossNavList){

    for (let i = 0; i < navList.children.length; i++) {
        navList.children[i].addEventListener('click', (event) => {
            let {target} = event;console.log(1)
            let eventBurger = target.closest('.header-nav-berger');
            if(!checkLinkActive(navList.children[i])){
                if(eventBurger !== null){
                    handleBurgerMenu();
                }
                removeActiveClass(navList, crossNavList)
                navList.children[i].classList.add('header-nav-item-link-active');
                crossNavList.children[i].classList.add('header-nav-item-link-active');
            }
            else{
                
                handleBurgerMenu();
            }
        })
    }
}
function removeActiveClass(navList, crossNavList){
    for (let i = 0; i < navList.children.length; i++) {
        if(checkLinkActive(navList.children[i])){
            navList.children[i].classList.remove('header-nav-item-link-active');
            crossNavList.children[i].classList.remove('header-nav-item-link-active');
        }
    }
}
function checkLinkActive(linkItem){
    return linkItem.classList.contains('header-nav-item-link-active');
}
function handleBurgerMenu(){
    headerBurger.children[0].classList.toggle('header-nav-rotate-line-first')
    headerBurger.children[1].classList.toggle('header-nav-rotate-line-second')
    navMenu.classList.toggle('disable-burger-menu');
    body.classList.toggle('disableScroll');
}
setEvenNavLinks(headerNavList, headerNavBergerList);
setEvenNavLinks(headerNavBergerList, headerNavList);
headerBurger.addEventListener('click', handleBurgerMenu);

sliderCarousel.addEventListener('animationend', (event) => {

})