import {Gifts} from './Gifts.js'
const paramsUrl = (new URL(document.location)).searchParams;
const body = document.body;
const headerBurger = document.querySelector('.header-burger');
const navMenu = document.querySelector('.header-nav-berger');
const headerNavList = document.querySelector('.header-nav-list');
const headerNavBergerList = document.querySelector('.header-nav-berger__list');
const modal = document.querySelector('.modal-window');
const modalCartWindow = document.querySelector('.modal-window-conteiner-cart');
const btnCloseModalWindow = document.querySelector('.btn-close');
const giftsCartsConteiner = document.querySelector('.gifts-carts-conteiner');

let windowWidth = checkWindowWidth();

export const gifts = new Gifts();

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

            event.preventDefault();
            let href = event.currentTarget.href;
            setTimeout(() => {
                window.location = href; 
            }, 700);
            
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

// modal -window

giftsCartsConteiner.addEventListener('click', defineIdCartToEvent);
btnCloseModalWindow.addEventListener('click', closeModalWindow);
modal.addEventListener('click', closeModalWindow);


function defineIdCartToEvent(event){
    let {target} = event;
    let id = target.closest('.cart-conteiner').id;
    insertDataInModalWindow(gifts.getGiftsToId(id));
    closeModalWindow();
} 

let cartImg = document.querySelector('.modal-window-cart-conteiner-img');                  
let cartSubtitle = document.querySelector('.cart-subtitle');                 
let carTtitle = document.querySelector('.cart-title');                  
let cartDescription = document.querySelector('.cart-text');  

let superpowersValueLive = document.querySelector('.superpowers-value-live'); 
let superpowersValueCreate = document.querySelector('.superpowers-value-create'); 
let superpowersValueLove = document.querySelector('.superpowers-value-love'); 
let superpowersValueDream = document.querySelector('.superpowers-value-dream'); 

let superpowersIconLive = document.querySelector('.superpowers-icon-live'); 
let superpowersIconCreate = document.querySelector('.superpowers-icon-create'); 
let superpowersIconLove = document.querySelector('.superpowers-icon-love'); 
let superpowersIconDream = document.querySelector('.superpowers-icon-dream'); 


function setActiveIcon(listIcon, obj, namePower){
    let count = obj.superpowers[namePower] / 100;
    for (let index = 0; index < count; index++) {
        listIcon.children[index].classList.add('active-icon');   
    }
}
function removeActiveIcon(listIcon){
    for (let index = 0; index < listIcon.children.length; index++) {
        listIcon.children[index].classList.remove('active-icon');   
    }
}

function insertDataInModalWindow(obj){
    cartImg.style.backgroundImage = `url('${obj.src}')` || '#';
    cartImg.alt = obj.name || '#';
    cartSubtitle.textContent = obj.category || '-';
    cartSubtitle.classList.add(obj.colorCategory);
    carTtitle.textContent = obj.name || '-';
    cartDescription.textContent = obj.description || '-';

    superpowersValueLive.textContent = obj.superpowers.live || '-';
    superpowersValueCreate.textContent = obj.superpowers.create || '-';
    superpowersValueLove.textContent = obj.superpowers.love || '-';
    superpowersValueDream.textContent = obj.superpowers.dream || '-';
    setActiveIcon(superpowersIconLive, obj, 'live');
    setActiveIcon(superpowersIconCreate, obj, 'create');
    setActiveIcon(superpowersIconLove, obj, 'love');
    setActiveIcon(superpowersIconDream, obj, 'dream');
}
function closeModalWindow(){
    body.classList.toggle('modal-disable-scroll-off');
    modal.classList.toggle('open-modal-window');
    modalCartWindow.classList.toggle('open-modal-window');
    if(!checkActiveClass(modalCartWindow,'open-modal-window')){
        removeActiveIcon(superpowersIconLive);
        removeActiveIcon(superpowersIconCreate);
        removeActiveIcon(superpowersIconLove);
        removeActiveIcon(superpowersIconDream);
        cartSubtitle.classList.remove(cartSubtitle.classList[1])
    }
    
}
function checkActiveClass(linkItem, nameClass){
    return linkItem.classList.contains(nameClass);
}
