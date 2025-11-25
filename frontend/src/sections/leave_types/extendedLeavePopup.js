import React, { useState } from "react";
import closeIcon from "../../assets/icons/Close.png";
import profile from "../../assets/icons/profile.png";
import proofIcon from "../../assets/icons/proof.png";
import "../../styles/extended_leave_popup.css";

export default function ExtendedLeavePopup({ data, onClose }) {
  const [status, setStatus] = useState(data.status || "Pending");

  return (
    <div className="el-popup-overlay">
      <div className="el-popup-box">

        {/* Close */}
        <button className="el-close-btn" onClick={onClose}>
          <img src={closeIcon} alt="close" />
        </button>

        {/* Profile */}
        <img src={profile} className="el-profile-img" alt="profile" />
        <h2 className="el-username">{data.employee}</h2>
        <p className="el-role">UI/UX Engineer</p>

        {/* Card Box */}
        <div className="el-content-box">

          {/* Leave Type + Start Date */}
          <div className="el-row">
            <div>
              <label>Leave Type</label>
              <p className="el-value">{data.type}</p>
            </div>

            <div>
              <label>Start Date</label>
              <p className="el-value">{data.startDate}</p>
            </div>
          </div>

          {/* End Date + Proof */}
          <div className="el-row">
            <div>
              <label>End Date</label>
              <p className="el-value">{data.endDate}</p>
            </div>

            {/* Proof Button */}
            <div className="el-proof-section">
              <button className="el-proof-btn">
                <img src={proofIcon} alt="proof" />
                Proof Document
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="el-description-block">
            <label>Description</label>
            <p>{data.reason}</p>
          </div>

          {/* Status */}
          <label className="el-status-title">Status</label>
          <div className="el-status-box">

            <div className="el-status-option" onClick={() => setStatus("Pending")}>
              Pending
              <span
                className={`el-radio ${status === "Pending" ? "active pending" : ""}`}
              ></span>
            </div>

            <div className="el-status-divider"></div>

            <div className="el-status-option" onClick={() => setStatus("Rejected")}>
              Rejected
              <span
                className={`el-radio ${status === "Rejected" ? "active rejected" : ""}`}
              ></span>
            </div>

            <div className="el-status-divider"></div>

            <div className="el-status-option" onClick={() => setStatus("Approved")}>
              Approved
              <span
                className={`el-radio ${status === "Approved" ? "active approved" : ""}`}
              ></span>
            </div>

          </div>
        </div>

        {/* Update */}
        <button className="el-update-btn">Update</button>
      </div>
    </div>
  );
}
