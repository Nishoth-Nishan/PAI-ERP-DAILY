import React from "react";
import closeIcon from "../../assets/icons/Close.png";
import profile from "../../assets/icons/profile.png";
import proofIcon from "../../assets/icons/proof.png";
import "../../styles/fullDay_leave_popup.css";

export default function FullDayLeavePopup({ data, onClose }) {

  if (!data) return null;

  return (
    <div className="fd-popup-overlay">
      <div className="fd-popup-box">

        {/* Close Button */}
        <button className="fd-close-btn" onClick={onClose}>
          <img src={closeIcon} alt="close" />
        </button>

        {/* Profile */}
        <img
          src={data.image ? data.image : profile}
          alt="profile"
          className="fd-profile-img"
        />

        <h2 className="fd-username">{data.employee}</h2>
        <p className="fd-role">UI/UX Engineer</p>

        {/* Content Box */}
        <div className="fd-content-box">

          <div className="fd-row">
            <div>
              <label>Leave Type</label>
              <p className="fd-value">{data.type}</p>
            </div>

            <div>
              <label>Date</label>
              <p className="fd-value">{data.from}</p>
            </div>
          </div>

          <div className="fd-row">
            <div>
              <label>Description</label>
              <p className="fd-value">{data.reason}</p>
            </div>

            <div className="fd-proof-section">
              <button className="fd-proof-btn">
                <img src={proofIcon} alt="proof" />
                Proof Document
              </button>
            </div>
          </div>

          {/* Status */}
          <label>Status</label>
          <div className="fd-status-box">

            <div className="fd-status-option">
              <span>Pending</span>
              <span className={`fd-radio ${data.status === "Pending" ? "active pending" : ""}`}></span>
            </div>

            <div className="fd-status-divider"></div>

            <div className="fd-status-option">
              <span>Rejected</span>
              <span className={`fd-radio ${data.status === "Rejected" ? "active rejected" : ""}`}></span>
            </div>

            <div className="fd-status-divider"></div>

            <div className="fd-status-option">
              <span>Approved</span>
              <span className={`fd-radio ${data.status === "Approved" ? "active approved" : ""}`}></span>
            </div>

          </div>

        </div>

        {/* Update Button */}
        <button className="fd-update-btn">Update</button>

      </div>
    </div>
  );
}
