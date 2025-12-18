import {nav} from "./nav.js"
import {hero} from "./hero.js"

let h1 = React.createElement("h1", null, "Hello")

let root = ReactDOM.createRoot(document.querySelector("main"))

let div = React.createElement("div", {id: "main"}, [nav, hero])

root.render(div)

let fdiv = document.querySelector(".fdiv")

// let line = document.querySelector(".line") 


console.log(fdiv)
