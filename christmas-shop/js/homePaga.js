import { gifts } from './index.js';
import {CreatCartTemplate} from './creatCartTemplate.js';
import { Timer } from './timer.js';

const bestGiftsCartsConteiner = document.querySelector('.gifts-carts-conteiner');

const timerDays = document.querySelector('.timer-days-count');
const timerHours = document.querySelector('.timer-hours');
const timerMinutes = document.querySelector('.timer-minutes');
const timerSeconds = document.querySelector('.timer-seconds');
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

// Timer

const timer = new Timer();


setInterval(() => {
    let {d,h,m,s} = timer.countDownTime()
    timerDays.innerHTML = d;
    timerHours.innerHTML = h;
    timerMinutes.innerHTML = m;
    timerSeconds.innerHTML = s;
}, 1000);


// top scroll button

