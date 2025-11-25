import React from 'react';
import '../../styles/DashboardOverview.css';

export default function DashboardOverview() {
  const employees = [
    {
      id: 1,
      name: 'Leasie Watson',
      designation: 'Team Lead - Design',
      checkInLocation: 'Office',
      checkOutTime: '09:27 AM',
      status: 'On Time',
    },
    {
      id: 2,
      name: 'Darlene Robertson',
      designation: 'Web Designer',
      checkInLocation: 'Office',
      checkOutTime: '10:15 AM',
      status: 'Late',
    },
    {
      id: 3,
      name: 'Jacob Jones',
      designation: 'Medical Assistant',
      checkInLocation: 'Remote',
      checkOutTime: '10:24 AM',
      status: 'Late',
    },
    {
      id: 4,
      name: 'Kathryn Murphy',
      designation: 'Marketing Coordinator',
      checkInLocation: 'Office',
      checkOutTime: '09:10 AM',
      status: 'On Time',
    },
    {
      id: 5,
      name: 'Leslie Alexander',
      designation: 'Data Analyst',
      checkInLocation: 'Office',
      checkOutTime: '09:15 AM',
      status: 'On Time',
    },
    {
      id: 6,
      name: 'Ronald Richards',
      designation: 'Python Developer',
      checkInLocation: 'Remote',
      checkOutTime: '09:29 AM',
      status: 'On Time',
    },
    {
      id: 7,
      name: 'Jenny Wilson',
      designation: 'React JS Developer',
      checkInLocation: 'Remote',
      checkOutTime: '11:30 AM',
      status: 'Late',
    },
  ];

  return (
    <section className="attendance-section" aria-labelledby="attendance-title">
      <div className="attendance-header">
        <h2 id="attendance-title" className="attendance-title">
          Attendance Overview
        </h2>

        <button
          type="button"
          className="view-all-button"
          aria-label="View all attendance"
        >
          View All
        </button>
      </div>

      <div
        className="attendance-table-wrapper"
        role="region"
        aria-labelledby="attendance-title"
        aria-label="Attendance table"
      >
        <table className="attendance-table" role="table" aria-label="Attendance">
          <thead>
            <tr>
              <th className="col-employee">Employee Name</th>
              <th className="col-designation">Designation</th>
              <th className="col-checkin">Check In</th>
              <th className="col-checkout">Check Out</th>
              <th className="col-status">Status</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} className="attendance-row">
                <td className="employee-cell">
                  <div className="employee-info">
                    <div className="avatar" aria-hidden>
                      {getInitials(emp.name)}
                    </div>
                    <div className="employee-name" title={emp.name}>
                      {emp.name}
                    </div>
                  </div>
                </td>

                <td className="designation-cell" title={emp.designation}>
                  {emp.designation}
                </td>

                <td className="checkin-cell">{emp.checkInLocation}</td>
                <td className="checkout-cell">{emp.checkOutTime}</td>

                <td className="status-cell">
                  <span
                    className={`status-badge ${
                      emp.status.toLowerCase().includes('late') ? 'late' : 'on-time'
                    }`}
                  >
                    {emp.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** small helper to get initials from full name */
function getInitials(fullName = '') {
  const parts = fullName.trim().split(' ').filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
