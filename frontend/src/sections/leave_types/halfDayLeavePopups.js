import React from "react";
import closeIcon from "../../assets/icons/Close.png";
import profile from "../../assets/icons/profile.png";
import proofIcon from "../../assets/icons/proof.png";
import "../../styles/halfDay_leave_popup.css";

export default function HalfDayLeavePopup({ data, onClose }) {
  if (!data) return null;

  return (
    <div className="hd-popup-overlay">
      <div className="hd-popup-box">

        {/* Close Button */}
        <button className="hd-close-btn" onClick={onClose}>
          <img src={closeIcon} alt="close" />
        </button>

        {/* Profile */}
        <img
          src={data.image ? data.image : profile}
          alt="profile"
          className="hd-profile-img"
        />

        <h2 className="hd-username">{data.employee}</h2>
        <p className="hd-role">UI/UX Engineer</p>

        {/* Content Section */}
        <div className="hd-content-box">

          {/* Leave Type + Date */}
          <div className="hd-row">
            <div>
              <label>Leave Type</label>
              <p className="hd-value">{data.type}</p>
            </div>

            <div>
              <label>Date</label>
              <p className="hd-value">{data.from}</p>
            </div>
          </div>

          {/* Start Time + Proof */}
          <div className="hd-row">
            <div>
              <label>Start Time</label>
              <p className="hd-value">{data.from}</p>
            </div>

            <div className="hd-proof-section">
              <button className="hd-proof-btn">
                <img src={proofIcon} alt="proof" />
                Proof Document
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="hd-description-block">
            <label>Description</label>
            <p className="hd-value">{data.reason}</p>
          </div>

          {/* Status */}
          <label>Status</label>
          <div className="hd-status-box">

            <div className="hd-status-option">
              <span>Pending</span>
              <span
                className={`hd-radio ${data.status === "Pending" ? "active pending" : ""}`}
              ></span>
            </div>

            <div className="hd-status-divider"></div>

            <div className="hd-status-option">
              <span>Rejected</span>
              <span
                className={`hd-radio ${data.status === "Rejected" ? "active rejected" : ""}`}
              ></span>
            </div>

            <div className="hd-status-divider"></div>

            <div className="hd-status-option">
              <span>Approved</span>
              <span
                className={`hd-radio ${data.status === "Approved" ? "active approved" : ""}`}
              ></span>
            </div>

          </div>
        </div>

        {/* Update Button */}
        <button className="hd-update-btn">Update</button>

      </div>
    </div>
  );
}
