import {Gifts} from './Gifts.js'
import {CreatCartTemplate} from './creatCartTemplate.js';

const bestGiftsCartsConteiner = document.querySelector('.best-gifts-carts-conteiner');
// best Gifts
const gifts = new Gifts();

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
