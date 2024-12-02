// import {Data} from '../giftsData.js' ;
import {Gifts} from './Gifts.js'
import {CreatCartTemplate} from './creatCartTemplate.js';

const paramsUrl = (new URL(document.location)).searchParams;
const body = document.body;
const headerBurger = document.querySelector('.header-burger');
const navMenu = document.querySelector('.header-nav-berger');
const headerNavList = document.querySelector('.header-nav-list');
const headerNavBergerList = document.querySelector('.header-nav-berger__list');
const bestGiftsCartsConteiner = document.querySelector('.best-gifts-carts-conteiner');


let windowWidth = checkWindowWidth();

document.addEventListener("DOMContentLoaded", ()=> {
    console.log('Ok');
});

window.addEventListener(`resize`, () => {
    windowWidth = checkWindowWidth();
    if(windowWidth > 768 && !checkAtiveBurger()){
        handleBurgerMenu();
    }
}, false);


export function checkWindowWidth(){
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
        navList.children[i].children[0].addEventListener('click', (event) => {
            let {target} = event;
            let eventBurger = target.closest('.header-nav-berger');
            if(!checkLinkActive(navList.children[i])){
                if(eventBurger !== null && navList.children[0].children[0].childNodes[0].nodeValue !== navList.children[i].children[0].childNodes[0].nodeValue){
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
function checkAtiveBurger(){
   return navMenu.classList.contains('disable-burger-menu'); 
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

// best Gifts
const gifts = new Gifts();

function appendBestGifts(){
    let bestGifts = gifts.getRandomBestGigts();
    addCardInDOM(bestGiftsCartsConteiner, bestGifts)
}

function addCardInDOM (objDOM, arr){
    // console.log(objDOM,arr)
    arr.forEach(item => {
     objDOM.append(new CreatCartTemplate(item).createCard().getCard());
    });
 }
 appendBestGifts();

