import { Component } from "./component.js";
export class Button extends Component {
    constructor({id, className, text, onClick }) {
      super({ tag: "button", className, text, id});
      if (onClick) {
        this.onClick = onClick;
        this.addListener("click", this.onClick);
      }
    
    }
  
    destroy() {
      this.removeListener("click", this.onClick);
      super.destroy();
    }
    
  }