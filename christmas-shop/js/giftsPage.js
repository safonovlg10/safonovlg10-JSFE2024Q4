import {Gifts} from './Gifts.js'
import {CreatCartTemplate} from './creatCartTemplate.js';

const tabsCategoryList = document.querySelector('.gifts-tabs-conteiner').children;
const giftsCartsConteiner = document.querySelector('.gifts-carts-conteiner');

const gifts = new Gifts();


for (let i = 0; i < tabsCategoryList.length; i++) {
    tabsCategoryList[i].addEventListener('click', (event) => {
        const {target} = event;
        getGiftsToCategory(target.textContent);
        console.log(tabsCategoryList[i])

        removeActiveTabs(tabsCategoryList)
        tabsCategoryList[i].classList.add('tablinks-active', 'disable-events')

    })
}
function removeActiveTabs(navList){
    for (let i = 0; i < navList.length; i++) {
        if(checkLinkTabs(navList[i])){
            navList[i].classList.remove('tablinks-active', 'disable-events');
        }
    }
}
function checkLinkTabs(linkItem){
    return linkItem.classList.contains('tablinks-active');
}



function getGiftsToCategory(category){
    let initCategory = category || 'all';
    let arrGiftsToCategory = gifts.getGiftsToCategory(category);
    appendGiftsCarts(arrGiftsToCategory);
}

function appendGiftsCarts(gifts){
    giftsCartsConteiner.innerHTML = '';
    addCardInDOM(giftsCartsConteiner, gifts)
}

function addCardInDOM (objDOM, arr){
    // console.log(objDOM,arr)
    arr.forEach(item => {
     objDOM.append(new CreatCartTemplate(item).createCard().getCard());
    });
 }
 getGiftsToCategory('all');

