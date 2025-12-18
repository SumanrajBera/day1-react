const fDivText1 = React.createElement("p", null, "2024")
const fDivLine = React.createElement("div", {className: "line"})
const fDivText2 = React.createElement("p", null, "Product Manager")


const sDivsDivNum1Text1 = React.createElement("p", {className: "num"}, "+200")
const sDivsDivNum1Text2 = React.createElement("p", null, "Project Completed")

const sDivsDivNum2Text1 = React.createElement("p", {className: "num"}, "+50")
const sDivsDivNum2Text2 = React.createElement("p", null, "Starup Raised")

const sDivNum1 = React.createElement("div", {className: "numDiv"},[sDivsDivNum1Text1,sDivsDivNum1Text2])
const sDivNum2 = React.createElement("div", {className: "numDiv"},[sDivsDivNum2Text1,sDivsDivNum2Text2])

const sTop = React.createElement("div", {className: "top"}, [sDivNum1,sDivNum2]);

const sDivHtext = React.createElement("h1", null, "Hello");
const sDivSubText = React.createElement("p", null, "— It's D.Nova a design wizard");
const sBot = React.createElement("div", {className: "bottom"}, [sDivHtext,sDivSubText]);

const img = React.createElement("img", {src: "assets/portrait.svg"})

const firstDiv = React.createElement("div",{className: "fdiv"}, [fDivText1,fDivLine,fDivText2])
const secondDiv = React.createElement("div",{className: "sdiv"}, [sTop, sBot])
const thirdDiv = React.createElement("div",{className: "tdiv"}, img)

const groupDiv = React.createElement("div",{className: "gdiv"}, [secondDiv, img])

export const hero = React.createElement("div",{className: "hero"}, [firstDiv, groupDiv])