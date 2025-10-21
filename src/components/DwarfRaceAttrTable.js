import React, { useState } from "react";

function DwarfRaceAttrTable (props) {

  //  amount of attribute points that user can assign initialized to 5
  const [dwarfStamina, setDwarfStamina] = useState(18);
  const [dwarfAttributePointsToAssign, setDwarfAttributePointsToAssign] = useState(5);
  
  
  // variables to store user character dwarf attribute selctions
  const [dwarfMeleeAttack, setDwarfMeleeAttack] = useState(2);
  const [dwarfMeleeDefence, setDwarfMeleeDefence] = useState(2);
  const [dwarfRangedAttack, setDwarfRangedAttack] = useState(1);
  const [dwarfRangedDefence, setDwarfRangedDefence] = useState(1);
  
// ------- functions for dwarf attribute setting -------

  // Function is called everytime dwarf melee attack decrement button is clicked
  const decrementDwarfMeleeAttack = () => {
    // check if dwarfMeleeAttack at minimum state of 1: if is issue alert cannot be decremented further, otherwise
    // is decremented by 1 and attribute points to assign incremented by 1
    if(dwarfMeleeAttack == 2) {
      alert("cannot reduce below miniumum value of 2 for a dwarf");
    } else {
      setDwarfMeleeAttack(dwarfMeleeAttack - 1);
      setDwarfAttributePointsToAssign(dwarfAttributePointsToAssign + 1);
    }
  };  

  // Function is called everytime dwarf melee attack increment button is clicked
  const incrementDwarfMeleeAttack = () => {
    // check if dwarfMeleeAttack at maximum state of 5: if is issue alert cannot be incremented further
    // check if attribute points to assign is greater than 0: if not then issue alert no attribute points available to assign  
    // otherwise attribute value incremented by 1 
    if(dwarfMeleeAttack == 5) {
      alert("cannot increase above miaximum value of 5");
    } else if(dwarfAttributePointsToAssign == 0) {
      alert("no more attribute points to assign");
    } else {
      setDwarfMeleeAttack(dwarfMeleeAttack + 1);
      setDwarfAttributePointsToAssign(dwarfAttributePointsToAssign - 1);
    }
  };

  // Function is called everytime dwarf melee defence decrement button is clicked
  const decrementDwarfMeleeDefence = () => {
    // check if dwarfMeleeDefence at minimum state of 1: if is issue alert cannot be decremented further, otherwise
    // is decremented by 1 and attribute points to assign incremented by 1
    if(dwarfMeleeDefence == 2) {
      alert("cannot reduce below miniumum value of 2 for a dwarf");
    } else {
      setDwarfMeleeDefence(dwarfMeleeDefence - 1);
      setDwarfAttributePointsToAssign(dwarfAttributePointsToAssign + 1);
    }
  };

  // Function is called everytime dwarf melee defence increment button is clicked
  const incrementDwarfMeleeDefence = () => {
    // check if dwarfMeleeDefence at maximum state of 5: if is issue alert cannot be incremented further
    // check if attribute points to assign is greater than 0: if not then issue alert no attribute points available to assign  
    // otherwise attribute value incremented by 1 
    if(dwarfMeleeDefence == 5) {
      alert("cannot increase above miaximum value of 5");
    } else if(dwarfAttributePointsToAssign == 0) {
      alert("no more attribute points to assign");
    } else {
      setDwarfMeleeDefence(dwarfMeleeDefence + 1);
      setDwarfAttributePointsToAssign(dwarfAttributePointsToAssign - 1);
    }
  };
  
    // Function is called everytime dwarf ranged attack decrement button is clicked
  const decrementDwarfRangedAttack = () => {
    // check if dwarfRangedAttack at minimum state of 1: if is issue alert cannot be decremented further, otherwise
    // is decremented by 1 and attribute points to assign incremented by 1
    if(dwarfRangedAttack == 1) {
      alert("cannot reduce below miniumum value of 1 for a dwarf");
    } else {
      setDwarfRangedAttack(dwarfRangedAttack - 1);
      setDwarfAttributePointsToAssign(dwarfAttributePointsToAssign + 1);
    }
  };  

  // Function is called everytime dwarf ranged attack increment button is clicked
  const incrementDwarfRangedAttack = () => {
    // check if dwarfRangedAttack at maximum state of 5: if is issue alert cannot be incremented further
    // check if attribute points to assign is greater than 0: if not then issue alert no attribute points available to assign  
    // otherwise attribute value incremented by 1 
    if(dwarfRangedAttack == 5) {
      alert("cannot increase above miaximum value of 5");
    } else if(dwarfAttributePointsToAssign == 0) {
      alert("no more attribute points to assign");
    } else {
      setDwarfRangedAttack(dwarfRangedAttack + 1);
      setDwarfAttributePointsToAssign(dwarfAttributePointsToAssign - 1);
    }
  };

  // Function is called everytime dwarf ranged defence decrement button is clicked
  const decrementDwarfRangedDefence = () => {
    // check if dwarfRangedDefence at minimum state of 1: if is issue alert cannot be decremented further, otherwise
    // is decremented by 1 and attribute points to assign incremented by 1
    if(dwarfRangedDefence == 1) {
      alert("cannot reduce below miniumum value of 1 for a dwarf");
    } else {
      setDwarfRangedDefence(dwarfRangedDefence - 1);
      setDwarfAttributePointsToAssign(dwarfAttributePointsToAssign + 1);
    }
  };

  // Function is called everytime dwarf ranged defence increment button is clicked
  const incrementDwarfRangedDefence = () => {
    // check if dwarfRangedDefence at maximum state of 5: if is issue alert cannot be incremented further
    // check if attribute points to assign is greater than 0: if not then issue alert no attribute points available to assign  
    // otherwise attribute value incremented by 1 
    if(dwarfRangedDefence == 5) {
      alert("cannot increase above miaximum value of 5");
    } else if(dwarfAttributePointsToAssign == 0) {
      alert("no more attribute points to assign");
    } else {
      setDwarfRangedDefence(dwarfRangedDefence + 1);
      setDwarfAttributePointsToAssign(dwarfAttributePointsToAssign - 1);
    }
  };    

  return (
    <table>
      <thead>
        <tr>
          <th colSpan="4">Dwarf</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>stamina</td>
          <td><button><span className="hidden_txt">-</span></button></td>
          <td>{dwarfStamina}</td>
          <td><button><span className="hidden_txt">+</span></button></td>
        </tr>
        <tr>
          <td>melee attack</td>
          <td><button onClick={decrementDwarfMeleeAttack}>-</button></td>
          <td>{dwarfMeleeAttack}</td>
          <td><button onClick={incrementDwarfMeleeAttack}>+</button></td>
        </tr>
        <tr>
          <td>melee defence</td>
          <td><button onClick={decrementDwarfMeleeDefence}>-</button></td>
          <td>{dwarfMeleeDefence}</td>
          <td><button onClick={incrementDwarfMeleeDefence}>+</button></td>
        </tr>
        <tr>
          <td>ranged attack</td>
          <td><button onClick={decrementDwarfRangedAttack}>-</button></td>
          <td>{dwarfRangedAttack}</td>
          <td><button onClick={incrementDwarfRangedAttack}>+</button></td>
        </tr>
        <tr>
          <td>ranged defence</td>
          <td><button onClick={decrementDwarfRangedDefence}>-</button></td>
          <td>{dwarfRangedDefence}</td>
          <td><button onClick={incrementDwarfRangedDefence}>+</button></td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td>points to assign</td>
          <td><button><span className="hidden_txt">-</span></button></td>
          <td>{dwarfAttributePointsToAssign}</td>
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

export default DwarfRaceAttrTable;