// import {Gifts} from './Gifts.js'
export function CreatCartTemplate(dataObj){

        const self = this;
        let data = dataObj;
        let cardTemplate = null; 

    self.createCard = function(){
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
