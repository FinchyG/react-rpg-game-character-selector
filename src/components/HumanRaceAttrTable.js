import React, { useState } from "react";

function HumanRaceAttrTable (props) {

  //  amount of attribute points that user can assign initialized to 5
  const [humanStamina, setHumanStamina] = useState(20);
  const [humanAttributePointsToAssign, setHumanAttributePointsToAssign] = useState(5);
  
  
  // variables to store user character human attribute selctions
  const [humanMeleeAttack, setHumanMeleeAttack] = useState(1);
  const [humanMeleeDefence, setHumanMeleeDefence] = useState(1);
  const [humanRangedAttack, setHumanRangedAttack] = useState(1);
  const [humanRangedDefence, setHumanRangedDefence] = useState(1);
  
// ------- functions for human attribute setting -------

  // Function is called everytime human melee attack decrement button is clicked
  const decrementHumanMeleeAttack = () => {
    // check if humanMeleeAttack at minimum state of 1: if is issue alert cannot be decremented further, otherwise
    // is decremented by 1 and attribute points to assign incremented by 1
    if(humanMeleeAttack == 1) {
      alert("cannot reduce below miniumum value of 1 for a human");
    } else {
      setHumanMeleeAttack(humanMeleeAttack - 1);
      setHumanAttributePointsToAssign(humanAttributePointsToAssign + 1);
    }
  };  

  // Function is called everytime human melee attack increment button is clicked
  const incrementHumanMeleeAttack = () => {
    // check if humanMeleeAttack at maximum state of 5: if is issue alert cannot be incremented further
    // check if attribute points to assign is greater than 0: if not then issue alert no attribute points available to assign  
    // otherwise attribute value incremented by 1 
    if(humanMeleeAttack == 5) {
      alert("cannot increase above miaximum value of 5");
    } else if(humanAttributePointsToAssign == 0) {
      alert("no more attribute points to assign");
    } else {
      setHumanMeleeAttack(humanMeleeAttack + 1);
      setHumanAttributePointsToAssign(humanAttributePointsToAssign - 1);
    }
  };

  // Function is called everytime human melee defence decrement button is clicked
  const decrementHumanMeleeDefence = () => {
    // check if humanMeleeDefence at minimum state of 1: if is issue alert cannot be decremented further, otherwise
    // is decremented by 1 and attribute points to assign incremented by 1
    if(humanMeleeDefence == 1) {
      alert("cannot reduce below miniumum value of 1 for a human");
    } else {
      setHumanMeleeDefence(humanMeleeDefence - 1);
      setHumanAttributePointsToAssign(humanAttributePointsToAssign + 1);
    }
  };

  // Function is called everytime human melee defence increment button is clicked
  const incrementHumanMeleeDefence = () => {
    // check if humanMeleeDefence at maximum state of 5: if is issue alert cannot be incremented further
    // check if attribute points to assign is greater than 0: if not then issue alert no attribute points available to assign  
    // otherwise attribute value incremented by 1 
    if(humanMeleeDefence == 5) {
      alert("cannot increase above miaximum value of 5");
    } else if(humanAttributePointsToAssign == 0) {
      alert("no more attribute points to assign");
    } else {
      setHumanMeleeDefence(humanMeleeDefence + 1);
      setHumanAttributePointsToAssign(humanAttributePointsToAssign - 1);
    }
  };
  
    // Function is called everytime human ranged attack decrement button is clicked
  const decrementHumanRangedAttack = () => {
    // check if humanRangedAttack at minimum state of 1: if is issue alert cannot be decremented further, otherwise
    // is decremented by 1 and attribute points to assign incremented by 1
    if(humanRangedAttack == 1) {
      alert("cannot reduce below miniumum value of 1 for a human");
    } else {
      setHumanRangedAttack(humanRangedAttack - 1);
      setHumanAttributePointsToAssign(humanAttributePointsToAssign + 1);
    }
  };  

  // Function is called everytime human ranged attack increment button is clicked
  const incrementHumanRangedAttack = () => {
    // check if humanRangedAttack at maximum state of 5: if is issue alert cannot be incremented further
    // check if attribute points to assign is greater than 0: if not then issue alert no attribute points available to assign  
    // otherwise attribute value incremented by 1 
    if(humanRangedAttack == 5) {
      alert("cannot increase above miaximum value of 5");
    } else if(humanAttributePointsToAssign == 0) {
      alert("no more attribute points to assign");
    } else {
      setHumanRangedAttack(humanRangedAttack + 1);
      setHumanAttributePointsToAssign(humanAttributePointsToAssign - 1);
    }
  };

  // Function is called everytime human ranged defence decrement button is clicked
  const decrementHumanRangedDefence = () => {
    // check if humanRangedDefence at minimum state of 1: if is issue alert cannot be decremented further, otherwise
    // is decremented by 1 and attribute points to assign incremented by 1
    if(humanRangedDefence == 1) {
      alert("cannot reduce below miniumum value of 1 for a human");
    } else {
      setHumanRangedDefence(humanRangedDefence - 1);
      setHumanAttributePointsToAssign(humanAttributePointsToAssign + 1);
    }
  };

  // Function is called everytime human ranged defence increment button is clicked
  const incrementHumanRangedDefence = () => {
    // check if humanRangedDefence at maximum state of 5: if is issue alert cannot be incremented further
    // check if attribute points to assign is greater than 0: if not then issue alert no attribute points available to assign  
    // otherwise attribute value incremented by 1 
    if(humanRangedDefence == 5) {
      alert("cannot increase above miaximum value of 5");
    } else if(humanAttributePointsToAssign == 0) {
      alert("no more attribute points to assign");
    } else {
      setHumanRangedDefence(humanRangedDefence + 1);
      setHumanAttributePointsToAssign(humanAttributePointsToAssign - 1);
    }
  };    

  return (
    <table>
      <thead>
        <tr>
          <th colSpan="4">Human</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>stamina</td>
          <td><button><span className="hidden_txt">-</span></button></td>
          <td>{humanStamina}</td>
          <td><button><span className="hidden_txt">+</span></button></td>
        </tr>
        <tr>
          <td>melee attack</td>
          <td><button onClick={decrementHumanMeleeAttack}>-</button></td>
          <td>{humanMeleeAttack}</td>
          <td><button onClick={incrementHumanMeleeAttack}>+</button></td>
        </tr>
        <tr>
          <td>melee defence</td>
          <td><button onClick={decrementHumanMeleeDefence}>-</button></td>
          <td>{humanMeleeDefence}</td>
          <td><button onClick={incrementHumanMeleeDefence}>+</button></td>
        </tr>
        <tr>
          <td>ranged attack</td>
          <td><button onClick={decrementHumanRangedAttack}>-</button></td>
          <td>{humanRangedAttack}</td>
          <td><button onClick={incrementHumanRangedAttack}>+</button></td>
        </tr>
        <tr>
          <td>ranged defence</td>
          <td><button onClick={decrementHumanRangedDefence}>-</button></td>
          <td>{humanRangedDefence}</td>
          <td><button onClick={incrementHumanRangedDefence}>+</button></td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td>points to assign</td>
          <td><button><span className="hidden_txt">-</span></button></td>
          <td>{humanAttributePointsToAssign}</td>
          <td><button><span className="hidden_txt">-</span></button></td>
        </tr>
        <tr>
          <td colSpan="4">
            <button onClick={props.confirmUserCharaterSelection}>confirm selection</button>
          </td>
        </tr>        
      </tfoot>      
    </table>
  );
};

export default HumanRaceAttrTable;