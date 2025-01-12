import { Header } from "./headerComponent/createHeaderComponent.js";
import { Main } from "./mainComponent/createMainComponent.js";
import { Keyboard } from "./keyboardComponent/createKeyboardComponent.js";




// console.log(Header.getChildren()[0].getChildren()[0], Main.getNode().classList.value)
// console.log( Main.getChildren().forEach((item) => console.log(item.getNode().classList.value === 'keyboard')) )


function initGameScreenDisplays(){
	document.body.append(Header.getNode(), Main.getNode());
	const key = new Keyboard('EASY');
	key.createKeyElements()
	Main.getChildren()[1].append(key.createKeyElements('EASY'))

}

initGameScreenDisplays()


