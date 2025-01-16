import { Component } from "../component.js";
import { Button } from "../buttonComponent.js";
import { Display } from "./displayComponent.js";

const display = new Display({

  className: "display",
  onClick: function checkKey(e) {
      const key = e.key;
      console.log(e,this.value += key)
      if(key >= '0' && key <= '9' || key == '+' || key == '(' || key == ')' || key == '-' ||
      key == 'ArrowLeft' || key == 'ArrowRight' || key == 'Delete' || key == 'Backspace'){
        console.log(e,this.value += key)
        return true;
      }
      return false;
  }
});

const sectionComputer = new Component({
    tag: "section",
    className: "computer"
  }, new Component({
    
    className: "display-wrapper"
  }, display
  )
  
);


const sectionKeyboard = new Component({
    tag: "section",
    className: "keyboard"
})

const main = new Component({
    tag: "main",
    className: "main",
  }, sectionComputer, sectionKeyboard
);

export const Main = main;