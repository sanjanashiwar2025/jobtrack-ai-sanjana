import { useState } from "react";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarClock,
  Mic,
  FileText,
  Bot,
  BarChart3,
  Settings,
  Plus,
  CheckCircle2,
  XCircle,
  Trash2,
} from "lucide-react";

import "./App.css";

function App() {
  const [showForm, setShowForm] = useState(false);

  const [applications, setApplications] = useState([
    {
      id: 1,
      company: "Google",
      role: "AI/ML Intern",
      location: "Bangalore",
      salary: "₹50,000/month",
      dateApplied: "2026-08-02",
      deadline: "",
      status: "Interview",
      notes: "",
    },
    {
      id: 2,
      company: "Microsoft",
      role: "Software Engineer Intern",
      location: "Hyderabad",
      salary: "₹45,000/month",
      dateApplied: "2026-08-01",
      deadline: "",
      status: "Applied",
      notes: "",
    },
    {
      id: 3,
      company: "Amazon",
      role: "Data Analyst Intern",
      location: "Bangalore",
      salary: "₹40,000/month",
      dateApplied: "2026-07-30",
      deadline: "",
      status: "Screening",
      notes: "",
    },
  ]);

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    location: "",
    salary: "",
    url: "",
    dateApplied: "",
    deadline: "",
    status: "Applied",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.company.trim() || !formData.role.trim()) {
      alert("Please enter the company and job role.");
      return;
    }

    const newApplication = {
      id: Date.now(),
      ...formData,
    };

    setApplications((prev) => [newApplication, ...prev]);

    setFormData({
      company: "",
      role: "",
      location: "",
      salary: "",
      url: "",
      dateApplied: "",
      deadline: "",
      status: "Applied",
      notes: "",
    });

    setShowForm(false);
  };

  const handleDelete = (id) => {
    setApplications((prev) =>
      prev.filter((application) => application.id !== id)
    );
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Interview":
        return "purpleStatus";

      case "Applied":
        return "blueStatus";

      case "Screening":
        return "yellowStatus";

      case "Offer":
        return "greenStatus";

      case "Rejected":
        return "redStatus";

      case "Saved":
        return "grayStatus";

      default:
        return "blueStatus";
    }
  };

  const totalApplications = applications.length;

  const interviewCount = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const offerCount = applications.filter(
    (app) => app.status === "Offer"
  ).length;

  const rejectedCount = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  const savedCount = applications.filter(
    (app) => app.status === "Saved"
  ).length;

  const appliedCount = applications.filter(
    (app) => app.status === "Applied"
  ).length;

  const screeningCount = applications.filter(
    (app) => app.status === "Screening"
  ).length;

  return (
    <div className="app">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="logo">
          <div className="logoIcon">J</div>

          <span>
            JobTrack <b>AI</b>
          </span>
        </div>

        <div className="sectionTitle">MAIN</div>

        <div className="navItem active">
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </div>

        <div className="navItem">
          <BriefcaseBusiness size={19} />
          <span>Applications</span>
        </div>

        <div className="navItem">
          <CalendarClock size={19} />
          <span>Deadlines</span>
        </div>

        <div className="navItem">
          <Mic size={19} />
          <span>Interviews</span>
        </div>

        <div className="sectionTitle">TOOLS</div>

        <div className="navItem">
          <FileText size={19} />
          <span>Resumes</span>
        </div>

        <div className="navItem">
          <Bot size={19} />
          <span>AI Tools</span>
        </div>

        <div className="navItem">
          <BarChart3 size={19} />
          <span>Analytics</span>
        </div>

        <div className="sectionTitle">OTHER</div>

        <div className="navItem">
          <Settings size={19} />
          <span>Settings</span>
        </div>

        <div className="profile">

          <div className="avatar">S</div>

          <div>
            <strong>Sanjana</strong>
            <small>Job Seeker</small>
          </div>

        </div>

      </aside>


      {/* MAIN */}

      <main className="main">

        {/* HEADER */}

        <div className="header">

          <div>
            <h1>Good evening, Sanjana 👋</h1>

            <p>
              Here's what's happening with your job search.
            </p>
          </div>

          <button
            className="addButton"
            onClick={() => setShowForm(true)}
          >
            <Plus size={18} />
            Add Application
          </button>

        </div>


        {/* STATS */}

        <div className="stats">

          <div className="statCard">

            <div className="icon blue">
              <BriefcaseBusiness size={22} />
            </div>

            <div>
              <p>Total Applications</p>

              <h2>{totalApplications}</h2>

              <span>
                Your applications
              </span>
            </div>

          </div>


          <div className="statCard">

            <div className="icon purple">
              <Mic size={22} />
            </div>

            <div>
              <p>Interviews</p>

              <h2>{interviewCount}</h2>

              <span>
                Interview stage
              </span>
            </div>

          </div>


          <div className="statCard">

            <div className="icon green">
              <CheckCircle2 size={22} />
            </div>

            <div>
              <p>Offers</p>

              <h2>{offerCount}</h2>

              <span>
                Successful applications
              </span>
            </div>

          </div>


          <div className="statCard">

            <div className="icon red">
              <XCircle size={22} />
            </div>

            <div>
              <p>Rejected</p>

              <h2>{rejectedCount}</h2>

              <span>
                Keep going 💪
              </span>
            </div>

          </div>

        </div>


        {/* TWO COLUMNS */}

        <div className="twoColumns">


          {/* PIPELINE */}

          <div className="card">

            <div className="cardHeader">

              <div>
                <h3>Application Pipeline</h3>

                <p>
                  Track where your applications stand.
                </p>
              </div>

              <button>
                View all
              </button>

            </div>


            <div className="pipeline">

              <div className="pipelineItem">

                <div className="dot gray"></div>

                <p>Saved</p>

                <strong>{savedCount}</strong>

              </div>


              <div className="pipelineItem">

                <div className="dot blueDot"></div>

                <p>Applied</p>

                <strong>{appliedCount}</strong>

              </div>


              <div className="pipelineItem">

                <div className="dot yellowDot"></div>

                <p>Screening</p>

                <strong>{screeningCount}</strong>

              </div>


              <div className="pipelineItem">

                <div className="dot purpleDot"></div>

                <p>Interview</p>

                <strong>{interviewCount}</strong>

              </div>


              <div className="pipelineItem">

                <div className="dot greenDot"></div>

                <p>Offers</p>

                <strong>{offerCount}</strong>

              </div>


              <div className="pipelineItem">

                <div className="dot redDot"></div>

                <p>Rejected</p>

                <strong>{rejectedCount}</strong>

              </div>

            </div>

          </div>


          {/* DEADLINES */}

          <div className="card">

            <div className="cardHeader">

              <div>

                <h3>Upcoming Deadlines</h3>

                <p>
                  Don't miss an opportunity.
                </p>

              </div>

              <CalendarClock size={20} />

            </div>


            <div className="deadline">

              <div>
                <strong>Google AI Internship</strong>

                <small>
                  Application deadline
                </small>
              </div>

              <b className="today">
                Today
              </b>

            </div>


            <div className="deadline">

              <div>
                <strong>
                  Microsoft SDE Internship
                </strong>

                <small>
                  Coding assessment
                </small>
              </div>

              <b className="days">
                2 days
              </b>

            </div>


            <div className="deadline">

              <div>
                <strong>
                  Amazon Data Intern
                </strong>

                <small>
                  Application deadline
                </small>
              </div>

              <b className="safe">
                7 days
              </b>

            </div>

          </div>

        </div>


        {/* RECENT APPLICATIONS */}

        <div className="card applications">

          <div className="cardHeader">

            <div>

              <h3>
                Recent Applications
              </h3>

              <p>
                Your latest job applications.
              </p>

            </div>

            <button>
              View all
            </button>

          </div>


          <div className="table">

            <div className="tableHeader">

              <span>Company</span>

              <span>Role</span>

              <span>Date Applied</span>

              <span>Status</span>

              <span>Action</span>

            </div>


            {applications.length === 0 ? (

              <div className="emptyState">

                <BriefcaseBusiness size={30} />

                <h3>No applications yet</h3>

                <p>
                  Click "Add Application" to get started.
                </p>

              </div>

            ) : (

              applications.map((application) => (

                <div
                  className="tableRow"
                  key={application.id}
                >

                  <strong>
                    {application.company}
                  </strong>

                  <span>
                    {application.role}
                  </span>

                  <span>
                    {application.dateApplied
                      ? new Date(
                          application.dateApplied
                        ).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "Not specified"}
                  </span>

                  <b
                    className={`status ${getStatusClass(
                      application.status
                    )}`}
                  >
                    {application.status}
                  </b>

                  <button
                    className="deleteButton"
                    onClick={() =>
                      handleDelete(application.id)
                    }
                    title="Delete application"
                  >
                    <Trash2 size={16} />
                  </button>

                </div>

              ))

            )}

          </div>

        </div>

      </main>


      {/* ADD APPLICATION MODAL */}

      {showForm && (

        <div
          className="modalOverlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowForm(false);
            }
          }}
        >

          <div className="modal">

            <div className="modalHeader">

              <div>

                <h2>
                  Add New Application
                </h2>

                <p>
                  Track a new job application.
                </p>

              </div>


              <button
                className="closeButton"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>

            </div>


            <form onSubmit={handleSave}>

              <div className="formGrid">


                <div className="formGroup">

                  <label>
                    Company *
                  </label>

                  <input
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. Google"
                    required
                  />

                </div>


                <div className="formGroup">

                  <label>
                    Job Role *
                  </label>

                  <input
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    placeholder="e.g. AI/ML Intern"
                    required
                  />

                </div>


                <div className="formGroup">

                  <label>
                    Location
                  </label>

                  <input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Bangalore"
                  />

                </div>


                <div className="formGroup">

                  <label>
                    Salary
                  </label>

                  <input
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="e.g. ₹50,000/month"
                  />

                </div>


                <div className="formGroup">

                  <label>
                    Job URL
                  </label>

                  <input
                    name="url"
                    value={formData.url}
                    onChange={handleChange}
                    placeholder="https://..."
                  />

                </div>


                <div className="formGroup">

                  <label>
                    Date Applied
                  </label>

                  <input
                    type="date"
                    name="dateApplied"
                    value={formData.dateApplied}
                    onChange={handleChange}
                  />

                </div>


                <div className="formGroup">

                  <label>
                    Deadline
                  </label>

                  <input
                    type="date"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleChange}
                  />

                </div>


                <div className="formGroup">

                  <label>
                    Status
                  </label>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >

                    <option value="Saved">
                      Saved
                    </option>

                    <option value="Applied">
                      Applied
                    </option>

                    <option value="Screening">
                      Screening
                    </option>

                    <option value="Interview">
                      Interview
                    </option>

                    <option value="Offer">
                      Offer
                    </option>

                    <option value="Rejected">
                      Rejected
                    </option>

                  </select>

                </div>

              </div>


              <div className="formGroup fullWidth">

                <label>
                  Notes
                </label>

                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Add any notes about this application..."
                  rows="4"
                ></textarea>

              </div>


              <div className="modalActions">

                <button
                  type="button"
                  className="cancelButton"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="saveButton"
                >
                  Save Application
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;