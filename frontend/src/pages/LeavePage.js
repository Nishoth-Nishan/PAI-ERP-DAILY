import React, { useState } from "react";
import "../styles/leave_management.css";

import actionIcon from "../assets/icons/action.png";
import searchIcon from "../assets/icons/search.png";
import mainfilterIcon from "../assets/icons/main_filter.png";
import subFilterIcon from "../assets/icons/subFilter.png";

/* POPUPS */
import FullDayLeavePopup from "../sections/leave_types/fullDayLeavePopups";
import HalfDayLeavePopup from "../sections/leave_types/halfDayLeavePopups";
import HoursPermissionLeavePopup from "../sections/leave_types/hourPermissionPopup";
import ExtendedLeavePopup from "../sections/leave_types/extendedLeavePopup";
import CompulsoryLeavePopup from "../sections/leave_types/compulsaryLeavePopup";

/* Filter dropdown */
import FilterLeavePopup from "../sections/leave_types/FilterLeavePopup";

export default function LeaveManagement() {
  const [activePeriod, setActivePeriod] = useState("today");
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedLeave, setSelectedLeave] = useState(null);
  const [popupType, setPopupType] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const [showFilterPopup, setShowFilterPopup] = useState(false);

  /* ============================================================
      FULL DUMMY DATA FOR TESTING UI / PAGINATION / FILTERS
  ============================================================ */
  const leaves = [
    // ---------- FULL DAY ----------
    {
      id: 1,
      employee: "S. Sanjeevan",
      type: "Full Day",
      reason: "Casual Leave",
      from: "02 Jan 2025",
      to: "02 Jan 2025",
      status: "Pending",
    },
    {
      id: 2,
      employee: "R. Ajay",
      type: "Full Day",
      reason: "Sick Leave",
      from: "08 Feb 2025",
      to: "08 Feb 2025",
      status: "Approved",
    },

    // ---------- HALF DAY ----------
    {
      id: 3,
      employee: "V. Magesh",
      type: "Half Day",
      reason: "University Exam",
      from: "7:00 AM",
      to: "11:00 AM",
      status: "Pending",
    },
    {
      id: 4,
      employee: "K. Dilshan",
      type: "Half Day",
      reason: "Doctor Appointment",
      from: "1:00 PM",
      to: "5:00 PM",
      status: "Approved",
    },

    // ---------- HOURS PERMISSION ----------
    {
      id: 5,
      employee: "H. Vinoth",
      type: "Hours Permission",
      reason: "Bank Work",
      from: "10:00 AM",
      to: "12:00 PM",
      status: "Pending",
    },
    {
      id: 6,
      employee: "S. Sanjeevan",
      type: "Hours Permission",
      reason: "Personal Work",
      from: "3:00 PM",
      to: "5:00 PM",
      status: "Approved",
    },

    // ---------- EXTENDED LEAVE ----------
    {
      id: 7,
      employee: "Y. Hari",
      type: "Extended Leave",
      reason: "Trip to Colombo",
      startDate: "12 June 2025",
      endDate: "16 June 2025",
      status: "Pending",
    },
    {
      id: 8,
      employee: "L. Kumaran",
      type: "Extended Leave",
      reason: "Family Wedding",
      startDate: "01 March 2025",
      endDate: "05 March 2025",
      status: "Approved",
    },

    // ---------- COMPULSORY LEAVE ----------
    {
      id: 9,
      employee: "T. Manoj",
      type: "Compulsory Leave",
      reason: "Office Rule Violation",
      extendedDate: "02 Feb 2025",
      status: "Pending",
    },
    {
      id: 10,
      employee: "S. Sanjeevan",
      type: "Compulsory Leave",
      reason: "Attendance Issue",
      extendedDate: "15 Jan 2025",
      status: "Approved",
    },

    // ---------- MORE DATA ----------
    {
      id: 11,
      employee: "A. Nilan",
      type: "Full Day",
      reason: "Travel",
      from: "20 Feb 2025",
      to: "20 Feb 2025",
      status: "Rejected",
    },
    {
      id: 12,
      employee: "K. Piriyan",
      type: "Hours Permission",
      reason: "Medical",
      from: "9:30 AM",
      to: "10:30 AM",
      status: "Approved",
    },
    {
      id: 13,
      employee: "M. Arsh",
      type: "Half Day",
      reason: "Exam",
      from: "1:00 PM",
      to: "5:00 PM",
      status: "Pending",
    },
    {
      id: 14,
      employee: "D. Jemi",
      type: "Full Day",
      reason: "Function",
      from: "11 Mar 2025",
      to: "11 Mar 2025",
      status: "Approved",
    },
  ];

  /* ============================================================
        OPEN CORRECT POPUP BASED ON LEAVE TYPE
  ============================================================ */
  const handleActionClick = (leave) => {
    setSelectedLeave(leave);

    switch (leave.type) {
      case "Full Day":
        setPopupType("fullDay");
        break;
      case "Half Day":
        setPopupType("halfDay");
        break;
      case "Hours Permission":
        setPopupType("hours");
        break;
      case "Extended Leave":
        setPopupType("extended");
        break;
      case "Compulsory Leave":
        setPopupType("compulsory");
        break;
      default:
        setPopupType(null);
    }

    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setPopupType(null);
    setSelectedLeave(null);
  };

  /* Simple search filter (by employee / reason / type) */
  const filteredLeaves = leaves.filter((l) => {
    const t = searchTerm.toLowerCase();
    if (!t) return true;
    return (
      l.employee.toLowerCase().includes(t) ||
      l.type.toLowerCase().includes(t) ||
      l.reason.toLowerCase().includes(t)
    );
  });

  return (
    <div className="leave-wrapper">
      {/* PERIOD TOGGLE */}
      <div className="leave-period-toggle">
        <button
          className={`period-btn ${activePeriod === "today" ? "active" : ""}`}
          onClick={() => setActivePeriod("today")}
        >
          Today
        </button>

        <button
          className={`period-btn ${activePeriod === "week" ? "active" : ""}`}
          onClick={() => setActivePeriod("week")}
        >
          Week
        </button>
      </div>

      {/* SUMMARY CARDS – Figma style */}
      <div className="leave-stats">
        <div className="stat-card">
          <span className="stat-number">84</span>
          <span className="stat-label">Pending Approvals</span>
        </div>

        <div className="stat-card">
          <span className="stat-number">16</span>
          <span className="stat-label">Approved Leaves</span>
        </div>

        <div className="stat-card">
          <span className="stat-number">20</span>
          <span className="stat-label">Rejected Leaves</span>
        </div>

        <div className="stat-card">
          <span className="stat-number">20</span>
          <span className="stat-label">Today Leaves</span>
        </div>
      </div>

      {/* MAIN CONTENT BOX */}
      <div className="leave-requests">
        <div className="leave-header">
          <h3>Leave Requests</h3>

          <div className="leave-tools">
            {/* Filter button + dropdown */}
            <div className="filter-wrapper">
              <button
                className="main-filter-btn"
                type="button"
                onClick={() => setShowFilterPopup((prev) => !prev)}
              >
                <img src={mainfilterIcon} alt="Filter" />
              </button>

              {showFilterPopup && (
                <FilterLeavePopup onClose={() => setShowFilterPopup(false)} />
              )}
            </div>

            {/* Search */}
            <div className="search-box">
              <img src={searchIcon} className="search-icon" alt="Search" />
              <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* DESKTOP TABLE VIEW */}
        <div className="leave-table">
          <table>
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>
                  <div className="header-with-icon">
                    Leave Type
                    <img src={subFilterIcon} alt="Sort by leave type" />
                  </div>
                </th>
                <th>Reason</th>
                <th>
                  <div className="header-with-icon">
                    Leave From
                    <img src={subFilterIcon} alt="Sort by start date" />
                  </div>
                </th>
                <th>
                  <div className="header-with-icon">
                    Leave To
                    <img src={subFilterIcon} alt="Sort by end date" />
                  </div>
                </th>
                <th>
                  <div className="header-with-icon">
                    Status
                    <img src={subFilterIcon} alt="Sort by status" />
                  </div>
                </th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredLeaves.map((item) => (
                <tr key={item.id}>
                  <td>{item.employee}</td>
                  <td>{item.type}</td>
                  <td>{item.reason}</td>
                  <td>{item.from || item.startDate || item.extendedDate}</td>
                  <td>{item.to || item.endDate || "-"}</td>

                  <td>
                    <span
                      className={`status-tag ${item.status.toLowerCase()}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="action-btn"
                      type="button"
                      onClick={() => handleActionClick(item)}
                    >
                      <img src={actionIcon} alt="View details" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARD VIEW */}
        <div className="leave-cards">
          {filteredLeaves.map((item) => (
            <div className="leave-card" key={item.id}>
              <div className="card-top">
                <h4>{item.employee}</h4>
                <button
                  type="button"
                  className="card-action-btn"
                  onClick={() => handleActionClick(item)}
                >
                  <img src={actionIcon} alt="View details" />
                </button>
              </div>

              <div className="card-row">
                <span>Leave Type</span>
                <p>{item.type}</p>
              </div>

              <div className="card-row">
                <span>Reason</span>
                <p>{item.reason}</p>
              </div>

              <div className="card-row">
                <span>From</span>
                <p>{item.from || item.startDate || item.extendedDate}</p>
              </div>

              <div className="card-row">
                <span>To</span>
                <p>{item.to || item.endDate || "-"}</p>
              </div>

              <div
                className={`card-status ${item.status.toLowerCase()}`}
              >
                {item.status}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DETAIL POPUPS */}
      {showPopup && popupType === "fullDay" && (
        <FullDayLeavePopup data={selectedLeave} onClose={closePopup} />
      )}

      {showPopup && popupType === "halfDay" && (
        <HalfDayLeavePopup data={selectedLeave} onClose={closePopup} />
      )}

      {showPopup && popupType === "hours" && (
        <HoursPermissionLeavePopup data={selectedLeave} onClose={closePopup} />
      )}

      {showPopup && popupType === "extended" && (
        <ExtendedLeavePopup data={selectedLeave} onClose={closePopup} />
      )}

      {showPopup && popupType === "compulsory" && (
        <CompulsoryLeavePopup data={selectedLeave} onClose={closePopup} />
      )}
    </div>
  );
}
