import { Component } from "../component.js";
import { Button } from "../buttonComponent.js";


const sectionComputer = new Component({
    tag: "section",
    className: "computer"
  }, new Component({
    
    className: "display-wrapper"
  },
  new Component({
    
    className: "display",
    text: "012"
  })),
  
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