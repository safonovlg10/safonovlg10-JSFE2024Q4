import {Data} from '../giftsData.js' ;
import {CreatCartTemplate} from './creatCartTemplate.js';

export function Gifts (){
    const self = this;
    let data = [];
    let dataCategor = [];
    let arrImg = ['gift-for-work','gift-for-health', 'gift-for-harmony'];
    
    function setPropertyInObj(){
        let category = new Set();
        data.forEach((value, index)=>{
            value.id = index;
            value.src = `./assets/img/${arrImg[parsingSrcImg(value) - 1]}.png`;
            value.colorCategory = setColorCategory(value);
            category.add(value.category);
            
        });
        dataCategor = Array.from(category);
        // console.log(dataCategor);
    }
    function setColorCategory(item){
        return item.category === "For Work" ? 'tag-purple' : item.category === "For Health" ? 'tg-green' : 'tag-pink';
    }
    function parsingSrcImg(item){
        return item.category === "For Work" ? 1 : item.category === "For Health" ? 2 : 3;
    }
   
    function setData(){
        data = Data;
    }
    function checkArrForMatch(dataArr, dataItem){
        for (let i = 0; i < dataArr.length; i++) {
             if(dataArr[i].id === dataItem.id){
                 return false;
             }
         }
        return true;
     }
    self.getData = function(){
        return data;
    }
    self.getRandomBestGigts = function(count = 4){
        let randomBestGifts = [];
        let flag = true;
        for (let i = 0; i < count; i++) {
            flag = true;
            while(flag) {
                let randomIndex = Math.floor(Math.random() * data.length);
                if(checkArrForMatch(randomBestGifts, data[randomIndex])){
                    randomBestGifts.push(data[randomIndex]);
                    flag = false;
                }
                
            }
        }

        return randomBestGifts
    }
    self.getGiftsToCategory = function(category){
        if(category.toLowerCase() === 'all'){
            return self.getData()
        }
        return data.filter((value) => {
            return value.category.toLowerCase() === category.toLowerCase();
        })
    }


    setData();
    setPropertyInObj();

}