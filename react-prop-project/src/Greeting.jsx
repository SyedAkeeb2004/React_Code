import React from "react";

export default function Greeting(props) {
  return (
    <div>
      <h2>Hello, {props.name}!</h2>
      <h2>{props.name}'s age is {props.age}</h2>
      <h2>{props.name}'s skills are</h2>
      
      <ul>
        {props.skill.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}