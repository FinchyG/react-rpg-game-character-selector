import React, { useState } from "react";

function ElfRaceAttrTable (props) {

  //  amount of attribute points that user can assign initialized to 5
  const [elfStamina, setElfStamina] = useState(16);
  const [elfAttributePointsToAssign, setElfAttributePointsToAssign] = useState(5);
  
  
  // variables to store user character elf attribute selctions
  const [elfMeleeAttack, setElfMeleeAttack] = useState(2);
  const [elfMeleeDefence, setElfMeleeDefence] = useState(2);
  const [elfRangedAttack, setElfRangedAttack] = useState(3);
  const [elfRangedDefence, setElfRangedDefence] = useState(3);
  
// ------- functions for elf attribute setting -------

  // Function is called everytime elf melee attack decrement button is clicked
  const decrementElfMeleeAttack = () => {
    // check if elfMeleeAttack at minimum state of 1: if is issue alert cannot be decremented further, otherwise
    // is decremented by 1 and attribute points to assign incremented by 1
    if(elfMeleeAttack == 2) {
      alert("cannot reduce below miniumum value of 2 for a elf");
    } else {
      setElfMeleeAttack(elfMeleeAttack - 1);
      setElfAttributePointsToAssign(elfAttributePointsToAssign + 1);
    }
  };  

  // Function is called everytime elf melee attack increment button is clicked
  const incrementElfMeleeAttack = () => {
    // check if elfMeleeAttack at maximum state of 5: if is issue alert cannot be incremented further
    // check if attribute points to assign is greater than 0: if not then issue alert no attribute points available to assign  
    // otherwise attribute value incremented by 1 
    if(elfMeleeAttack == 5) {
      alert("cannot increase above miaximum value of 5");
    } else if(elfAttributePointsToAssign == 0) {
      alert("no more attribute points to assign");
    } else {
      setElfMeleeAttack(elfMeleeAttack + 1);
      setElfAttributePointsToAssign(elfAttributePointsToAssign - 1);
    }
  };

  // Function is called everytime elf melee defence decrement button is clicked
  const decrementElfMeleeDefence = () => {
    // check if elfMeleeDefence at minimum state of 1: if is issue alert cannot be decremented further, otherwise
    // is decremented by 1 and attribute points to assign incremented by 1
    if(elfMeleeDefence == 2) {
      alert("cannot reduce below miniumum value of 2 for a elf");
    } else {
      setElfMeleeDefence(elfMeleeDefence - 1);
      setElfAttributePointsToAssign(elfAttributePointsToAssign + 1);
    }
  };

  // Function is called everytime elf melee defence increment button is clicked
  const incrementElfMeleeDefence = () => {
    // check if elfMeleeDefence at maximum state of 5: if is issue alert cannot be incremented further
    // check if attribute points to assign is greater than 0: if not then issue alert no attribute points available to assign  
    // otherwise attribute value incremented by 1 
    if(elfMeleeDefence == 5) {
      alert("cannot increase above miaximum value of 5");
    } else if(elfAttributePointsToAssign == 0) {
      alert("no more attribute points to assign");
    } else {
      setElfMeleeDefence(elfMeleeDefence + 1);
      setElfAttributePointsToAssign(elfAttributePointsToAssign - 1);
    }
  };
  
    // Function is called everytime elf ranged attack decrement button is clicked
  const decrementElfRangedAttack = () => {
    // check if elfRangedAttack at minimum state of 1: if is issue alert cannot be decremented further, otherwise
    // is decremented by 1 and attribute points to assign incremented by 1
    if(elfRangedAttack == 3) {
      alert("cannot reduce below miniumum value of 3 for a elf");
    } else {
      setElfRangedAttack(elfRangedAttack - 1);
      setElfAttributePointsToAssign(elfAttributePointsToAssign + 1);
    }
  };  

  // Function is called everytime elf ranged attack increment button is clicked
  const incrementElfRangedAttack = () => {
    // check if elfRangedAttack at maximum state of 5: if is issue alert cannot be incremented further
    // check if attribute points to assign is greater than 0: if not then issue alert no attribute points available to assign  
    // otherwise attribute value incremented by 1 
    if(elfRangedAttack == 5) {
      alert("cannot increase above miaximum value of 5");
    } else if(elfAttributePointsToAssign == 0) {
      alert("no more attribute points to assign");
    } else {
      setElfRangedAttack(elfRangedAttack + 1);
      setElfAttributePointsToAssign(elfAttributePointsToAssign - 1);
    }
  };

  // Function is called everytime elf ranged defence decrement button is clicked
  const decrementElfRangedDefence = () => {
    // check if elfRangedDefence at minimum state of 1: if is issue alert cannot be decremented further, otherwise
    // is decremented by 1 and attribute points to assign incremented by 1
    if(elfRangedDefence == 3) {
      alert("cannot reduce below miniumum value of 3 for a elf");
    } else {
      setElfRangedDefence(elfRangedDefence - 1);
      setElfAttributePointsToAssign(elfAttributePointsToAssign + 1);
    }
  };

  // Function is called everytime elf ranged defence increment button is clicked
  const incrementElfRangedDefence = () => {
    // check if elfRangedDefence at maximum state of 5: if is issue alert cannot be incremented further
    // check if attribute points to assign is greater than 0: if not then issue alert no attribute points available to assign  
    // otherwise attribute value incremented by 1 
    if(elfRangedDefence == 5) {
      alert("cannot increase above miaximum value of 5");
    } else if(elfAttributePointsToAssign == 0) {
      alert("no more attribute points to assign");
    } else {
      setElfRangedDefence(elfRangedDefence + 1);
      setElfAttributePointsToAssign(elfAttributePointsToAssign - 1);
    }
  };    

  return (
    <table>
      <thead>
        <tr>
          <th colSpan="4">Elf</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>stamina</td>
          <td><button><span className="hidden_txt">-</span></button></td>
          <td>{elfStamina}</td>
          <td><button><span className="hidden_txt">+</span></button></td>
        </tr>
        <tr>
          <td>melee attack</td>
          <td><button onClick={decrementElfMeleeAttack}>-</button></td>
          <td>{elfMeleeAttack}</td>
          <td><button onClick={incrementElfMeleeAttack}>+</button></td>
        </tr>
        <tr>
          <td>melee defence</td>
          <td><button onClick={decrementElfMeleeDefence}>-</button></td>
          <td>{elfMeleeDefence}</td>
          <td><button onClick={incrementElfMeleeDefence}>+</button></td>
        </tr>
        <tr>
          <td>ranged attack</td>
          <td><button onClick={decrementElfRangedAttack}>-</button></td>
          <td>{elfRangedAttack}</td>
          <td><button onClick={incrementElfRangedAttack}>+</button></td>
        </tr>
        <tr>
          <td>ranged defence</td>
          <td><button onClick={decrementElfRangedDefence}>-</button></td>
          <td>{elfRangedDefence}</td>
          <td><button onClick={incrementElfRangedDefence}>+</button></td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td>points to assign</td>
          <td><button><span className="hidden_txt">-</span></button></td>
          <td>{elfAttributePointsToAssign}</td>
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

export default ElfRaceAttrTable;