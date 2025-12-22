import React from "react";
import ReactDOM from "react-dom/client";





/* 
    
<div id="parent">
  <div id="child">
    <h1>It is  heading</h1>
    <h2>It is  heading</h2>
  </div>
</div>; 

*/

const parent = React.createElement(
  "div",
  { id: "parent" },[
  React.createElement("div", { id: "child1" }, [
    React.createElement("h1", {}, "this is react "),
    React.createElement("h2", {}, "Itkkkkkkkkkkkkkkkkkkkkkkkkkkkk"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "It is  heading2"),
    React.createElement("h2", {}, "It is  h2 tag2"),
  ])
]
);

// JSX

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);

// createElement is an object  becomes html that the browser understnds

// const header = React.createElement("h1", { id: "header" }, "Hello World");
// {} is used for adding attributes like id, src, class
// {id:"header"} its a Atribute  what ever i passing over there go as a attribue over the react dom.nothing but a props
// React.createElement it besically creats a javascript object.

// console.log(header);

// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(header);
// its besically is an object. its job besically to take this object. create the h1 tag which was browser understands and put the
// DOM insides the root element that is put over in document.getElementById("root").

//  root.render  its responsible to take this object and put it up and
// coverted into a heading tag and put it up on the DOM.

// createElement when it is rendering in the DOM its converts itself  from the object  into the HTML. puts it up into the DOM.
