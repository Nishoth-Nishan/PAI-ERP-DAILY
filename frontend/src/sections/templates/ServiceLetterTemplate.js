import React, { useRef } from "react";
import "../../styles/service_letter_template.css";
import calendarIcon from "../../assets/icons/calender_icon.png";

export default function ServiceLetterTemplate() {
  // Refs for date inputs so clicking icon opens date picker
  const dateRef = useRef();
  const endRef = useRef();
  const joinRef = useRef();

  return (
    <div className="service-template-wrapper">

      {/* ---------- Header ---------- */}
      <div className="service-template-header">
        <h3 className="service-template-title">Service Letter</h3>
      </div>

      {/* ---------- Form ---------- */}
      <form className="service-template-form">

        {/* GRID INPUTS */}
        <div className="service-grid">

          {/* Name */}
          <div className="service-group">
            <label>Name</label>
            <input type="text" placeholder="e.g., Sanjeevan" />
          </div>

          {/* Designation */}
          <div className="service-group">
            <label>Designation</label>
            <select>
              <option value="">e.g., Full Stack Engineer</option>
              <option value="Full Stack Engineer">Full Stack Engineer</option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Backend Developer">Backend Developer</option>
              <option value="HR Manager">HR Manager</option>
            </select>
          </div>

          {/* Role */}
          <div className="service-group">
            <label>Role</label>
            <select>
              <option value="">e.g., Intern</option>
              <option value="Intern">Intern</option>
              <option value="Employee">Employee</option>
              <option value="Team Lead">Team Lead</option>
            </select>
          </div>

          {/* Date */}
          <div className="service-group">
            <label>Date</label>
            <div className="date-input-wrapper">
              <img
                src={calendarIcon}
                className="date-icon"
                alt="icon"
                onClick={() => dateRef.current.showPicker()}
              />
              <input type="date" ref={dateRef} />
            </div>
          </div>

          {/* Date of Ending */}
          <div className="service-group">
            <label>Date of Ending</label>
            <div className="date-input-wrapper">
              <img
                src={calendarIcon}
                className="date-icon"
                alt="icon"
                onClick={() => endRef.current.showPicker()}
              />
              <input type="date" ref={endRef} />
            </div>
          </div>

          {/* Date of Joining */}
          <div className="service-group">
            <label>Date of Joining</label>
            <div className="date-input-wrapper">
              <img
                src={calendarIcon}
                className="date-icon"
                alt="icon"
                onClick={() => joinRef.current.showPicker()}
              />
              <input type="date" ref={joinRef} />
            </div>
          </div>

        </div>

        {/* ---------- Responsibilities ---------- */}
        <div className="service-responsibilities">
          <label className="resp-label">Responsibilities</label>

          <div className="checkbox-list">
            {[
              "Developing and maintaining mobile and web applications using JavaScript, React native, React.js, Node.js and Laravel.",
              "Working on both front-end and back-end development.",
              "Designing and managing databases MySQL and MongoDB.",
              "Collaborating with cross-functional teams for project success.",
              "Ensuring high-quality code and best development practices.",
              "Designing user-friendly and responsive interfaces for Android platform.",
              "Implementing APIs and integrating third-party services.",
              "Web and mobile hosting responsibility.",
              "Project Management responsibility.",
              "Collaborating with UI/UX designers and backend developers to ensure seamless functionality."
            ].map((task, index) => (
              <label key={index} className="checkbox-item">
                <input type="checkbox" />
                <span>{task}</span>
              </label>
            ))}
          </div>
        </div>

        {/* ---------- Buttons ---------- */}
        <div className="service-buttons">
          <button type="button" className="cancel-btn">Cancel</button>
          <button type="button" className="preview-btn">Preview</button>
        </div>
      </form>

      {/* ---------- Save Button ---------- */}
      <div className="service-save">
        <button type="submit" className="save-btn">Save</button>
      </div>

    </div>
  );
}
