import { gifts } from './index.js';
import {CreatCartTemplate} from './creatCartTemplate.js';

const tabsCategoryList = document.querySelector('.gifts-tabs-conteiner').children;
const giftsCartsConteiner = document.querySelector('.gifts-carts-conteiner');

for (let i = 0; i < tabsCategoryList.length; i++) {
    tabsCategoryList[i].addEventListener('click', (event) => {
        const {target} = event;
        getGiftsToCategory(target.textContent);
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

// top scroll button

(function (){
    let topScrollBtn = document.querySelector('.top-scroll-btn');
    topScrollBtn.addEventListener('click',() =>{
        window.scrollTo(scrollY, 0);
    })
    window.onscroll = () =>{
        if (window.scrollY > 300){
            console.log(window.scrollY)
            topScrollBtn.classList.add('top-scroll-btn-active');
        }
        else{
            topScrollBtn.classList.remove(topScrollBtn.classList.item(1));
        }
    }

})();