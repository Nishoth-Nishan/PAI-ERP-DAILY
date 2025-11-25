// import React from 'react';
// import './ActionButton.css';

// import plusicon from "../../assets/icons/+icon.png"; // Make sure this path is correct

// const Actionbtn = ({ children, onClick, label = "" }) => {
//   return (
//     <button
//       type="button"
//       className="Action_btn"
//       onClick={onClick}
//       aria-label={label}
//     >
//       {children}
//       <span className="action-btn-text">{label}</span>
//        <img src={plusicon} alt="plus icon" className="plus-icon" />
//     </button>
//   );
// };

// export default Actionbtn;


import React from 'react';
import { useNavigate } from "react-router-dom";
import './ActionButton.css';

import plusicon from "../../assets/icons/+icon.png"; // ensure correct path

const Actionbtn = ({ children, onClick, label = "New Employee" }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();   // optional custom click
    } else {
      navigate("/employees/new"); // default behavior
    }
  };

  return (
    <button
      type="button"
      className="Action_btn"
      onClick={handleClick}
      aria-label={label}
    >
      <img src={plusicon} alt="plus icon" className="plus-icon" />
      <span className="action-btn-text">{label}</span>
      {children}
    </button>
  );
};

export default Actionbtn;
