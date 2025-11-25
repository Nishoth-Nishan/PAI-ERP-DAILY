import React, { useEffect, useRef } from "react";
import "../../styles/filter_leave_popup.css";

/**
 * Small dropdown that appears directly under the filter icon.
 * Closes automatically when clicking anywhere outside.
 */
export default function FilterLeavePopup({ onClose }) {
  const boxRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        onClose();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div className="flt-dropdown" ref={boxRef}>
      {/* Leave Type */}
      <div className="flt-section">
        <p className="flt-label">Leave Type</p>

        <label className="flt-check">
          <input type="checkbox" /> Full Day
        </label>
        <label className="flt-check">
          <input type="checkbox" /> Half Day
        </label>
        <label className="flt-check">
          <input type="checkbox" /> Hour Permission
        </label>
        <label className="flt-check">
          <input type="checkbox" /> Extended Leave
        </label>
        <label className="flt-check">
          <input type="checkbox" /> Compulsory Leave
        </label>
      </div>

      {/* Status */}
      <div className="flt-section">
        <p className="flt-label">Status</p>

        <label className="flt-check">
          <input type="checkbox" /> Pending
        </label>
        <label className="flt-check">
          <input type="checkbox" /> Approved
        </label>
        <label className="flt-check">
          <input type="checkbox" /> Rejected
        </label>
      </div>
    </div>
  );
}
