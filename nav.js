
const linksContent = ["About me", "Portfolio", "Services", "Blog"]
const linksArr = [];

for (let i = 0; i < linksContent.length; i++) {
    let p = React.createElement("p", { className: "link" }, `${linksContent[i]}`)
    linksArr.push(p)
}

const img = React.createElement("img", { src: "assets/wolfImg.svg" })
const icon = React.createElement("div", { className: "logo" }, img)


const linksDiv = React.createElement("div", { className: "links" }, [...linksArr])

let p = React.createElement("p", null, `Book a call`)
let i = React.createElement("i", { className: "ri-arrow-right-up-long-line" }, "")
const callDiv = React.createElement("div", { className: "callDiv" }, [p, i])

let menu = React.createElement("i", { className: "ri-menu-3-fill menu" }, "")

export const nav = React.createElement("nav", null, [icon, linksDiv, callDiv, menu])