import { Component } from "../component.js";
import { Button } from "../buttonComponent.js";
import { Keyboard } from "../keyboardComponent/createKeyboardComponent.js";
import { Main } from "../mainComponent/createMainComponent.js";
// import { sectionKeyboard } from "../keyboardComponent/createKeyboardComponent.js";

const buttonEasy = new Button({
  id: "level-easy",
  className: "button key level",
  text: "EASY",
  onClick: () => {
    let key = new Keyboard("EASY");
    Main.getChildren()[1].destroyChildren();
    Main.getChildren()[1].append(key.createKeyElements("EASY"));
  }
});
const buttonMedium = new Button({
  id: "level-medium",
  className: "button key level",
  text: "MEDIUM",
  onClick: () => {
    let key = new Keyboard("MEDIUM");
    key.createKeyElementsNumber();
    Main.getChildren()[1].destroyChildren();
    Main.getChildren()[1].append(key.createKeyElements("MEDIUM"));
    
  }
});
const buttonHard = new Button({
  id: "level-hard",
  className: "button key level",
  text: "HARD",
  onClick: () => {
    let keyE = new Keyboard("EASY");
    let keyM = new Keyboard("MEDIUM");
    keyE.createKeyElementsNumber();
    keyM.createKeyElementsNumber();
    Main.getChildren()[1].destroyChildren();
    Main.getChildren()[1].append(keyE.createKeyElements("EASY"));
    Main.getChildren()[1].append(keyM.createKeyElements("MEDIUM"));
  }
});
const controlLevelWrapper = new Component({
    className: "control-level-wrapper"
  }, buttonEasy, buttonMedium, buttonHard
);
const section = new Component({
    tag: "section",
    className: "control"
  }, controlLevelWrapper
);
const header = new Component({
    tag: "header",
    className: "header",
  }, section
);




export const Header = header;
