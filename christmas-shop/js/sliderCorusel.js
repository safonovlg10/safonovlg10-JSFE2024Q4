import {checkWindowWidth} from './index.js';

const sliderCarousel = document.querySelector('.slider-carousel-wrapper');
const slider = document.querySelector('.content-slider');
const sliderBtnPrev = document.querySelector('.slider-btn-arrow-prev');
const sliderBtnNext = document.querySelector('.slider-btn-arrow-next');

let windowWidth = checkWindowWidth();
let widthSlider = 0;
let countClick  = checkCountClick();
let visibleArea = slider.offsetWidth;
let stap = getStepSlider();
let position = 0;

window.addEventListener(`resize`, () => {
    windowWidth = checkWindowWidth();
    countClick  = checkCountClick();
    visibleArea = checkVisibleArea();
    resetPoitionSlider();
}, false);

function checkCountClick(){
    return windowWidth >= 768 ? 3 : 6; 
}
function checkVisibleArea(){
    return visibleArea = slider.offsetWidth;
}
function getStepSlider(){
    let stap = Math.round((widthSlider - visibleArea) / countClick);
    return stap;
}
function resetPoitionSlider(){
    position = 0;
    stap = getStepSlider();
    sliderCarousel.style.transform = `translateX(-${position}px)`;
    handleBtnSlider();
}

function slidPrev(){ 
    widthSlider = sliderCarousel.offsetWidth;
    stap = getStepSlider();
    position -= stap;
    sliderCarousel.style.transform = `translateX(-${position}px)`;
    handleBtnSlider();
    
}
function slidNext(){
    widthSlider = sliderCarousel.offsetWidth;
    stap = getStepSlider();
    position += stap;
    sliderCarousel.style.transform = `translateX(-${position}px)`;
    handleBtnSlider();
    
}
function handleBtnSlider(){
    if(position === 0){
        prevBtnSider(false);
        nextBtnSlider(true);
    }else if(position > 0 && position < (stap * countClick)){
        nextBtnSlider(true);
        prevBtnSider(true);
    }else{
        nextBtnSlider(false);
    }
}
function prevBtnSider(bool){
    sliderBtnPrev.disabled = !bool;
    if(bool) {
        sliderBtnPrev.classList.add('slider-btn-active','active-btn');
        sliderBtnPrev.classList.remove('disable-events');
    }else{
        sliderBtnPrev.classList.remove('slider-btn-active','active-btn');
        sliderBtnPrev.classList.add('disable-events');
    } 
}
function nextBtnSlider(bool){
    sliderBtnNext.disabled = !bool;
    if(bool) {
        sliderBtnNext.classList.add('slider-btn-active','active-btn');
        sliderBtnNext.classList.remove('disable-events');
    }else{
        sliderBtnNext.classList.remove('slider-btn-active','active-btn');
        sliderBtnNext.classList.add('disable-events');
    } 
}
sliderBtnPrev.addEventListener('click', slidPrev);
sliderBtnNext.addEventListener('click', slidNext);
