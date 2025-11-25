import React, { useRef } from "react";
import "../../styles/offer_letter_template.css";
import calendarIcon from "../../assets/icons/calender_icon.png";

export default function OfferLetterTemplate() {

  // FIXED universal date picker trigger
  const openCalendar = (ref) => {
    if (!ref.current) return;

    if (ref.current.showPicker) {
      ref.current.showPicker();     // Chrome, Edge
    } else {
      ref.current.focus();          // Firefox, Safari
      ref.current.click();
    }
  };

  const date1 = useRef();
  const date2 = useRef();
  const date3 = useRef();

  return (
    <div className="offer-template-wrapper">
      <div className="offer-template-header">
        <h3 className="offer-template-title">Offer Letter</h3>
      </div>

      <form className="offer-template-form">

        <div className="offer-grid">

          <div className="offer-group">
            <label>Name</label>
            <input type="text" placeholder="e.g., Sanjeevan" />
          </div>

          <div className="offer-group">
            <label>Address</label>
            <input type="text" placeholder="e.g., Inuvil, Jaffna" />
          </div>

          {/* Date */}
          <div className="offer-group">
            <label>Date</label>
            <div className="date-input-wrapper">
              <img
                src={calendarIcon}
                className="date-icon"
                alt="calendar"
                onClick={() => openCalendar(date1)}
              />
              <input type="date" ref={date1} />
            </div>
          </div>

          {/* Role */}
          <div className="offer-group">
            <label>Role</label>
            <select>
              <option value="">Select Role</option>
              <option>Developer</option>
              <option>Designer</option>
              <option>HR Manager</option>
            </select>
          </div>

          {/* Date of Joining */}
          <div className="offer-group">
            <label>Date of Joining</label>
            <div className="date-input-wrapper">
              <img
                src={calendarIcon}
                className="date-icon"
                alt="calendar"
                onClick={() => openCalendar(date2)}
              />
              <input type="date" ref={date2} />
            </div>
          </div>

          {/* Date of Ending */}
          <div className="offer-group">
            <label>Date of Ending</label>
            <div className="date-input-wrapper">
              <img
                src={calendarIcon}
                className="date-icon"
                alt="calendar"
                onClick={() => openCalendar(date3)}
              />
              <input type="date" ref={date3} />
            </div>
          </div>

          <div className="offer-group">
            <label>Department</label>
            <input type="text" placeholder="e.g., IT Department" />
          </div>

          <div className="offer-group">
            <label>Reporting Manager</label>
            <input type="text" placeholder="e.g., Sanjeevan" />
          </div>

          <div className="offer-group">
            <label>Reporting Manager Email</label>
            <input type="email" placeholder="e.g., example@pineappleai.com" />
          </div>

        </div>

        <div className="offer-buttons">
          <button className="cancel-btn" type="button">Cancel</button>
          <button className="preview-btn" type="button">Preview</button>
        </div>
      </form>

      <div className="offer-save">
        <button className="save-btn" type="submit">Save</button>
      </div>
    </div>
  );
}
