// import {Gifts} from './Gifts.js'
export function CreatCartTemplate(dataObj){

        const self = this;
        let data = dataObj;
        let cardTemplate = null; 

    self.createCard = function(){
        // console.log(data, cardTemplate)
        let card = document.createElement('div');
        card.classList.add('cart-conteiner');

        card.id = data.id;

        let wrapperImg = document.createElement('div');
        wrapperImg.classList.add('cart-wrapper-img');
        

        let imgCard = document.createElement('img');
        imgCard.classList.add('cart-img');
        imgCard.setAttribute('src', data.src);
        imgCard.setAttribute('alt', data.name);
        wrapperImg.append(imgCard);
        card.append(wrapperImg);

        let titleCard = document.createElement('div');
        titleCard.classList.add('cart-title-wrapper');

        let h4 = document.createElement('h4');
        h4.classList.add('cart-subtitle', data.colorCategory);
        h4.innerHTML = data.category;

        let h3 = document.createElement('h4');
        h3.classList.add('cart-title');
        h3.innerHTML = data.name;

        titleCard.append(h4);
        titleCard.append(h3);
        card.append(titleCard);

        cardTemplate = card;
        return self;
    }

    self.getCard = function(){
        return cardTemplate;
    }
}





// function createCard(obj){
//     let card = document.createElement('div');
//     card.classList.add('our-friends-card');
//     card.id = obj.id;
//     let imgCard = document.createElement('img');
//     imgCard.classList.add('our-friends-card-img');
//     imgCard.setAttribute('src', obj.img);
//     imgCard.setAttribute('alt', obj.name);
//     card.append(imgCard);
//     let titleCard = document.createElement('h3');
//     titleCard.classList.add('our-friends-card-title');
//     titleCard.innerHTML = obj.id;
//     card.append(titleCard);
//     let buttonCard = document.createElement('button');
//     buttonCard.classList.add('our-friends-card-btn');
//     buttonCard.setAttribute('type', 'button');
//     buttonCard.innerHTML = 'Learn more';
//     card.append(buttonCard);
//     return card;
// }


// return `<div class="cart-conteiner">
//                     <div class="cart-wrapper-img">
//                         <img src="./assets/img/gift-for-work.png" alt="gift for work" class="cart-img">
//                     </div>
//                     <div class="cart-title-wrapper">
//                         <h4 class="cart-subtitle">For work</h4>
//                         <h3 class="cart-title">Console.log Guru</h3>
//                     </div>
//                 </div>`