import { gifts } from './index.js';
import {CreatCartTemplate} from './creatCartTemplate.js';

const bestGiftsCartsConteiner = document.querySelector('.gifts-carts-conteiner');
// best Gifts


function appendBestGifts(){
    let bestGifts = gifts.getRandomBestGigts();
    addCardInDOM(bestGiftsCartsConteiner, bestGifts)
}

function addCardInDOM (objDOM, arr){
    console.log(objDOM,arr)
    arr.forEach(item => {
     objDOM.append(new CreatCartTemplate(item).createCard().getCard());
    });
 }
 appendBestGifts();
