import { Header } from "./headerComponent/createHeaderComponent.js";
import { Main } from "./mainComponent/createMainComponent.js";
import { Keyboard } from "./keyboardComponent/createKeyboardComponent.js";
import handleKeyDown from "./utili/handleKeyDown.js";


import showSetOfValues from "./utili/showSetOfValues.js";


let key = null;

// console.log(Header.getChildren()[0].getChildren()[0], Main.getNode().classList.value)
// console.log( Main.getChildren().forEach((item) => console.log(item.getNode().classList.value === 'keyboard')) )

function initGameScreenDisplays(){
	document.body.append(Header.getNode(), Main.getNode());
	key = new Keyboard();
	//'EASY'  "HARD"
	// Main.getChildren()[1].append(key.createKeyElements('EASY'))
	// Main.getChildren()[1].append(key.createKeyElements("MEDIUM"))
	Main.getChildren()[1].append(key.createKeyElements("HARD"))
	handleKeyDown();

}

window.onload = () =>{
	initGameScreenDisplays();
	startGame();
}

function startGame(){
	showSetOfValues("HARD", Main.getChildren()[1].getChildren()[0].getChildren());

}

export default key;
