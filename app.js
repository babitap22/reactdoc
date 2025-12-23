import React from "react";
import ReactDOM from "react-dom/client";

// it to create a React Element using the core React
// const parent = React.createElement(
//   "h1",
//   { id: "parent" },
//   "this is react course"
// );

// console.log(parent);

const Title = () => <h1 className="head">Namaste React</h1>;

// const data= AudioParam.getData();
// suppose this is a melesious api.  and this melesious api send some attacker do code executed. if a attacker want to do some js code in your browser. this is known as cross-site scripting(XSS) Attack.
// so the attacker can send this data. because it's a javascript it will be like cookies, session storage, local storage. the attacker can do attack for you. but jsx is so amazing that takes care of this thing.
// JSX takes care of this injection escape it. how it escape it? [read more]

//jsx not  randomly pass the data. it basicaly kind of sanitizing the data.

// A cross-site scripting (XSS) attack is a security vulnerability where an attacker injects malicious client-side scripts (usually JavaScript) into a legitimate and
// trusted website, which are then executed in the victim's browser. This allows the attacker to compromise the user's interaction with the application, potentially
// leading to data theft, account compromise, or other malicious activities.

// it is to create a React element usein JSX
// JSX
const HeadingComponent = () => (
  <div className="container">
    {/*1) <Title />
    2)<Title></Title>  this both are the same. we can write any of this time */}
    
    
    {Title()} 
    {/* i can call the function also */}
    <Title />
    <Title></Title>

    {/* {data} */}

    {/* <parent /> */}
    {/* babel all transpiling the code
    //- compomnent into a component like this is called component composition
    - its like composing two component to into another
    
    */}
    <h1 className="parent">Namaste React using JSX</h1>
  </div>
);
// console.log(HeadingComponent);
//  when this piece of code executed. this piece of code become a React Element.
// in both console.log the both of same. no difference

const root = ReactDOM.createRoot(document.getElementById("root"));
// If I want to render my functional component inside it
root.render(<HeadingComponent />);
// renndering react Element like this root.render(parent). and render a functional component root.render(<jsxHeading/>). this is how Babel undarstand.

// root.render(parent);
