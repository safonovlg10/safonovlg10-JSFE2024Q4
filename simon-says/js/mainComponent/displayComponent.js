import { Component } from "../component.js";

export class Display extends Component {
    constructor({ className, text, type, onClick }) {
      super({className, text});
      this.onClick = onClick;
      if (onClick) {
        this.onClick = onClick;
        this.addListener('click', this.onClick);
      }
    }
  
    setType(type) {
      this.setAttribute("type", type);
    }
  
    destroy() {
      this.removeListener("oninput", this.onClick);
      super.destroy();
    }
  }