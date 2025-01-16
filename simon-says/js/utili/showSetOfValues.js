



let arr = ["K", 'L',"7", 'P',"D", 'Z',"5", '9'];


let count = 0;

const showSetOfValues = (level, key) => { 
    let arrItems = [];
    if(count >= arr.length){
        count = 0;
        return;
    }
    if(level === 'EASY'){

        arr.forEach((value) => {
            console.log(value)
            key.forEach((item) => {
                if(item.getNode().textContent === String(value)){
                    arrItems.push(item.getNode());
                }
            })
        })
        console.log(arrItems)
    }
    if(level === "MEDIUM" || level === "HARD"){

        arr.forEach((value) => {
            key.forEach((item) => {
                item.getChildren().forEach((item) => {
                    if(item.getNode().textContent === String(value)){
                        arrItems.push(item.getNode());
                    }
                })
            })
        })
        console.log(arrItems)
    }
    const classActive = [{
        backgroundImage: "linear-gradient(to bottom, #757981, #bac4db)",
        transform: 'translateY(.1rem)'
    }];
    const animationTiming = {
        duration: 700,
        easing: "ease",
        iterations: 1,
        delay: 300,
      };
    const arrItem = arrItems[count]
    const animation = arrItem.animate(classActive, animationTiming);
    animation.addEventListener('finish', event => {
        count++;
        showSetOfValues(level, key);
    });
}


export default showSetOfValues;