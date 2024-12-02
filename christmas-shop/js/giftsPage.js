import {Gifts} from './Gifts.js'
import {CreatCartTemplate} from './creatCartTemplate.js';

const gifts = new Gifts();
console.log(gifts.getData())

const tabsCategoryList = document.querySelector('.gifts-tabs-conteiner').children;
for (let i = 0; i < tabsCategoryList.length; i++) {
    tabsCategoryList[i].addEventListener('click', (event) => {
        const {target} = event;
        getGiftsToCategory(target.textContent)
        
    })
    
}

console.log(tabsCategoryList[0].textContent)

function getGiftsToCategory(category){
    console.log(category)
    console.log(gifts.getGiftsToCategory(category));
}