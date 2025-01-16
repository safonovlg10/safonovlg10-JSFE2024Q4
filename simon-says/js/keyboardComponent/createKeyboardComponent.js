import { Component } from "../component.js";
import { Button } from "../buttonComponent.js";
const sectionKeyboard = new Component({
    tag: "section",
    className: "keyboard"
})
export class Keyboard {

    level = null;

    constructor(level){
        this.level = level;

        this.createKeyElementsNumber = function () {
            const line = new Component({
                className: 'keyboard-line'
            });
            for (let i = 48; i < 58; i++){
                const newButton = new Button({
                    id: `number_${i}`,
                    className: 'button key',
                    text: String.fromCharCode(i),
                    onClick: (e) => console.log(e)
                })
                
                line.append(newButton);
            } 
            return line;
        }
        this.createKeyElementsChar = function (sectionKeyboard) {
            let countLine = 0;
            let step = 65;
            let line = null;
            
            while(countLine < 3){
                    line = new Component({
                    className: 'keyboard-line'
                });
                for (let i = step; i < step + 10 && i < 91; i++){

                    const newButton = new Button({
                        id: `number_${i}`,
                        className: 'button key',
                        text: String.fromCharCode(i),
                        onClick: (e) => console.log(e)
                    })

                    line.append(newButton);
                     
                }

                sectionKeyboard.append(line);
                countLine++;
                step += 10;
            } 
            return sectionKeyboard;
        }
    }

    createKeyElements (level) {
      
        if(level === 'EASY'){

            return this.createKeyElementsNumber()
        }

        if(level === "MEDIUM"){
          
           return this.createKeyElementsChar(sectionKeyboard);
           
        }
        if(level === "HARD"){
           
            sectionKeyboard.append(this.createKeyElementsNumber());
            this.createKeyElementsChar(sectionKeyboard);
            return sectionKeyboard;
        }

        return console.log("Error");
            
        // for (let i = 48; i < 58; i++) console.log(String.fromCharCode(i));
        // for (let i = 65; i < 91; i++) console.log(String.fromCharCode(i));
        
    }
}

