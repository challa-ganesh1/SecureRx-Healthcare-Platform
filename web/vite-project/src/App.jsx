import { useState, useEffect } from "react";
import "./App.css";
import toast, { Toaster } from 'react-hot-toast';
import { DEMO_USERS } from './utils/demoData';
import { exportPrescriptionToPDF } from './utils/pdfExport';

/* ================= ICONS (Simple SVG replacement) ================= */
const ShieldIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);
const UserIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);
const FileTextIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);

/* ================= MAIN APP ================= */

export default function App() {
  const [view, setView] = useState("landing"); // landing, login, register, dashboard
  const [user, setUser] = useState(null); // { token, role, name, id }

  // Check for existing session
  useEffect(() => {
    // In a real app, verify token validity here
  }, []);

  const logout = () => {
    setUser(null);
    setView("landing");
  };

  return (
    <div className="app-container">
      <Toaster position="top-right" />
      {view === "landing" && <LandingPage onNavigate={setView} />}
      {view === "demo" && <DemoModePage onNavigate={setView} onAuth={setUser} />}
      {(view === "login" || view === "register") && (
        <AuthPage view={view} onNavigate={setView} onAuth={setUser} />
      )}
      {view === "dashboard" && user && (
        <DashboardShell user={user} onLogout={logout} />
      )}
    </div>
  );
}

/* ================= PAGES ================= */

function LandingPage({ onNavigate }) {
  return (
    <div className="landing-page" style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
      <nav style={{ padding: '1.5rem 3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '800', fontSize: '1.5rem', color: 'var(--primary)' }}>
          <ShieldIcon /> SecureRx
        </div>
        <div>
          <button className="btn-secondary" onClick={() => onNavigate("demo")}>🎭 Try Demo</button>
          <button className="btn-secondary" style={{ marginLeft: '1rem' }} onClick={() => onNavigate("login")}>Sign In</button>
          <button className="btn-primary" style={{ marginLeft: '1rem' }} onClick={() => onNavigate("register")}>Get Started</button>
        </div>
      </nav>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 2rem' }}>
        <div className="animate-fade-in" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: '3.5rem', lineHeight: '1.1', marginBottom: '1.5rem' }}>
            The Future of <span style={{ color: 'var(--primary)' }}>Secure Prescriptions</span>
          </h1>
          <p style={{ fontSize: '1.25rem', marginBottom: '3rem' }}>
            A tamper-proof ecosystem connecting Doctors, Patients, and Pharmacists via blockchain-verified records.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', textAlign: 'left' }}>
            <FeatureCard title="For Doctors" desc="Issue immutable digital prescriptions instantly." icon="🩺" />
            <FeatureCard title="For Patients" desc="Access your medical history securely anywhere." icon="👤" />
            <FeatureCard title="For Pharmacists" desc="Verify authenticity and dispense with confidence." icon="💊" />
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ title, desc, icon }) {
  return (
    <div className="card" style={{ padding: '2rem' }}>
      <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

/* ================= DEMO MODE ================= */

function DemoModePage({ onNavigate, onAuth }) {
  const loginAsDemo = async (userType) => {
    const demoUser = DEMO_USERS[userType];

    try {
      // Try to login first with legacy backend
      let res = await fetch('http://localhost:5050/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: demoUser.email, password: demoUser.password })
      });

      let data = await res.json();

      // If login fails, register the user first
      if (!res.ok) {
        res = await fetch('http://localhost:5050/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: demoUser.email,
            password: demoUser.password,
            role: demoUser.role,
            name: demoUser.name
          })
        });
        data = await res.json();
      }

      if (res.ok && data.token) {
        toast.success(`✅ Logged in as ${demoUser.name}!`);
        onAuth({
          token: data.token,
          role: data.role || demoUser.role,
          name: data.name || demoUser.name,
          id: data.id
        });
        onNavigate("dashboard");
      } else {
        toast.error("Demo login failed. Please try again.");
      }
    } catch (err) {
      toast.error("Connection error. Is the backend running?");
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, var(--bg-dark) 0%, var(--bg-darker) 100%)' }}>
      <div className="card" style={{ maxWidth: '600px', padding: '3rem', textAlign: 'center' }}>
        <h1 style={{ marginBottom: '1rem' }}>🎭 Demo Mode</h1>
        <p style={{ marginBottom: '2rem', opacity: 0.8 }}>Choose a role to explore the platform instantly</p>

        <div style={{ display: 'grid', gap: '1rem' }}>
          <button className="btn-primary" onClick={() => loginAsDemo('doctor')} style={{ padding: '1.5rem' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🩺</div>
            <div style={{ fontWeight: '600' }}>Login as Doctor</div>
            <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>Issue prescriptions</div>
          </button>

          <button className="btn-primary" onClick={() => loginAsDemo('patient')} style={{ padding: '1.5rem' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>👤</div>
            <div style={{ fontWeight: '600' }}>Login as Patient</div>
            <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>View medical history</div>
          </button>

          <button className="btn-primary" onClick={() => loginAsDemo('pharmacy')} style={{ padding: '1.5rem' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💊</div>
            <div style={{ fontWeight: '600' }}>Login as Pharmacist</div>
            <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>Verify & dispense</div>
          </button>
        </div>

        <button className="btn-secondary" onClick={() => onNavigate("landing")} style={{ marginTop: '2rem', width: '100%' }}>
          ← Back to Home
        </button>
      </div>
    </div>
  );
}

/* ================= AUTH ================= */

function AuthPage({ view, onNavigate, onAuth }) {
  const [role, setRole] = useState("patient");
  const [formData, setFormData] = useState({ email: "", password: "", name: "" });
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");
    const endpoint = view === "login" ? "login" : "register";
    try {
      const res = await fetch(`http://localhost:3000/auth/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, role }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || data.message || "Authentication failed");

      // New Auth Service returns access_token on login, but user object on register
      const authData = {
        token: data.access_token || data.token,
        role: data.role || role,
        name: data.name || formData.name,
        id: data.id || data.sub
      };

      toast.success(view === "login" ? "Welcome back!" : "Account created successfully!");
      onAuth(authData);
      onNavigate("dashboard");
    } catch (err) {
      toast.error(err.message);
      setError(err.message);
    }
  };

  return (
    <div style={{ width: '100%', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
      <div className="card animate-fade-in" style={{ width: '400px', padding: '2.5rem' }}>
        <h2 style={{ marginBottom: '0.5rem' }}>{view === "login" ? "Welcome Back" : "Create Account"}</h2>
        <p style={{ marginBottom: '2rem' }}>Enter your credentials to access SecureRx.</p>

        {view === "register" && (
          <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.5rem' }}>
            {['doctor', 'patient', 'pharmacy'].map(r => (
              <button
                key={r}
                onClick={() => setRole(r)}
                style={{
                  flex: 1,
                  padding: '0.5rem',
                  borderRadius: '6px',
                  border: role === r ? '2px solid var(--primary)' : '1px solid #e2e8f0',
                  background: role === r ? 'rgba(15, 118, 110, 0.1)' : 'white',
                  color: role === r ? 'var(--primary)' : '#64748b',
                  textTransform: 'capitalize'
                }}
              >
                {r}
              </button>
            ))}
          </div>
        )}

        {view === "register" && (
          <input
            placeholder="Full Name"
            style={{ marginBottom: '1rem' }}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
          />
        )}

        <input
          placeholder="Email Address"
          style={{ marginBottom: '1rem' }}
          onChange={e => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          style={{ marginBottom: '1.5rem' }}
          onChange={e => setFormData({ ...formData, password: e.target.value })}
        />

        {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}

        <button className="btn-primary" style={{ width: '100%', marginBottom: '1rem' }} onClick={handleSubmit}>
          {view === "login" ? "Sign In" : "Register"}
        </button>

        <div style={{ textAlign: 'center', fontSize: '0.875rem' }}>
          {view === "login" ? "Don't have an account? " : "Already have an account? "}
          <span
            style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: '600' }}
            onClick={() => onNavigate(view === "login" ? "register" : "login")}
          >
            {view === "login" ? "Sign Up" : "Log In"}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ================= DASHBOARD SHELL ================= */

function DashboardShell({ user, onLogout }) {
  return (
    <div className="app-shell" style={{ display: 'flex', width: '100%', height: '100vh' }}>
      <aside style={{ width: '250px', background: 'var(--bg-sidebar)', color: 'white', padding: '2rem', display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShieldIcon /> SecureRx
        </div>

        <div style={{ marginBottom: 'auto' }}>
          <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', marginBottom: '0.5rem' }}>Dashboard</div>
          <div style={{ padding: '0.75rem', opacity: 0.7 }}>Profile</div>
          <div style={{ padding: '0.75rem', opacity: 0.7 }}>Settings</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {user.name?.[0] || "U"}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '0.875rem', fontWeight: '600' }}>{user.name || "User"}</div>
            <div style={{ fontSize: '0.75rem', opacity: 0.7, textTransform: 'capitalize' }}>{user.role}</div>
          </div>
          <button onClick={onLogout} style={{ background: 'none', color: 'white', padding: 0 }}>⏻</button>
        </div>
      </aside>

      <main className="main-content" style={{ background: '#f1f5f9' }}>
        <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Dashboard</h2>
          <div style={{ padding: '0.5rem 1rem', background: 'white', borderRadius: '20px', fontSize: '0.875rem', boxShadow: 'var(--shadow-sm)' }}>
            Generated ID: {user.id ? user.id.substring(0, 8).toUpperCase() : "UNKNOWN"}
          </div>
        </header>

        {user.role === 'doctor' && <DoctorView user={user} />}
        {user.role === 'patient' && <PatientView user={user} />}
        {user.role === 'pharmacy' && <PharmacyView user={user} />}
      </main>
    </div>
  );
}

/* ================= ROLE VIEWS ================= */

function DoctorView({ user }) {
  const [form, setForm] = useState({ patientId: "", medicine: "", dosage: "", instructions: "" });
  const [success, setSuccess] = useState(null);

  const issueRx = async () => {
    const res = await fetch("http://localhost:5050/doctor/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": user.token // Note: user object has token
      },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      toast.success("✅ Prescription issued successfully!");
      setSuccess("Prescription issued securely on chain.");
      setForm({ patientId: "", medicine: "", dosage: "", instructions: "" });
      setTimeout(() => setSuccess(null), 3000);
    } else {
      const data = await res.json();
      toast.error(data.error || "Failed to issue prescription");
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
      <div className="card">
        <h3>Issue New Prescription</h3>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>Patient ID / Email</label>
            <input placeholder="ex: patient@head.com" value={form.patientId} onChange={e => setForm({ ...form, patientId: e.target.value })} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>Medicine Name</label>
              <input placeholder="ex: Amoxicillin" value={form.medicine} onChange={e => setForm({ ...form, medicine: e.target.value })} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>Dosage</label>
              <input placeholder="ex: 500mg" value={form.dosage} onChange={e => setForm({ ...form, dosage: e.target.value })} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>Instructions</label>
            <textarea placeholder="Take after meals..." rows="3" value={form.instructions} onChange={e => setForm({ ...form, instructions: e.target.value })} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {success ? <span style={{ color: 'var(--success)' }}>{success}</span> : <span></span>}
            <button className="btn-primary" onClick={issueRx}>Sign & Issue Rx</button>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Recent Activity</h3>
        <div style={{ opacity: 0.6, fontStyle: 'italic' }}>No recent activity loaded.</div>
      </div>
    </div>
  );
}

function PatientView({ user }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5050/patient/history", {
      headers: { "Authorization": user.token }
    })
      .then(res => res.json())
      .then(setHistory);
  }, []);

  return (
    <div className="card">
      <h3>My Medical History</h3>
      {history.length === 0 ? (
        <div style={{ padding: '2rem', textAlign: 'center', opacity: 0.5 }}>No prescriptions found.</div>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0', textAlign: 'left' }}>
              <th style={{ padding: '1rem' }}>Date</th>
              <th style={{ padding: '1rem' }}>Doctor</th>
              <th style={{ padding: '1rem' }}>Medicine</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {history.map(rx => (
              <tr key={rx._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '1rem' }}>{new Date(rx.createdAt).toLocaleDateString()}</td>
                <td style={{ padding: '1rem' }}>{rx.doctorName || "Dr. Unnamed"}</td>
                <td style={{ padding: '1rem' }}>
                  <div style={{ fontWeight: '500' }}>{rx.medicine}</div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>{rx.dosage}</div>
                </td>
                <td style={{ padding: '1rem' }}>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '20px',
                    background: rx.dispensed ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                    color: rx.dispensed ? 'var(--success)' : 'var(--warning)',
                    fontSize: '0.75rem', fontWeight: '600'
                  }}>
                    {rx.dispensed ? 'Dispensed' : 'Active'}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <button
                    className="btn-secondary"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                    onClick={() => {
                      exportPrescriptionToPDF(rx);
                      toast.success("📄 PDF downloaded!");
                    }}
                  >
                    Download PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function PharmacyView({ user }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);

  const search = async () => {
    const res = await fetch(`http://localhost:5050/pharmacy/patient/${query}`, {
      headers: { "Authorization": user.token }
    });
    const data = await res.json();
    setResults(data);
  };

  const dispense = async (id) => {
    const res = await fetch("http://localhost:5050/pharmacy/dispense", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": user.token
      },
      body: JSON.stringify({ id })
    });

    if (res.ok) {
      // Refresh
      search();
    }
  };

  return (
    <div style={{ display: 'grid', gap: '2rem' }}>
      <div className="card">
        <h3>Patient Lookup</h3>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <input placeholder="Enter Patient ID or Email" value={query} onChange={e => setQuery(e.target.value)} />
          <button className="btn-primary" onClick={search}>Fetch Records</button>
        </div>
      </div>

      {results && (
        <div className="card">
          <h3>Active Prescriptions</h3>
          {results.length === 0 ? (
            <p>No records found for this patient.</p>
          ) : (
            <div style={{ display: 'grid', gap: '1rem' }}>
              {results.map(rx => (
                <div key={rx._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid #f1f5f9', borderRadius: '8px' }}>
                  <div>
                    <div style={{ fontWeight: '600', color: 'var(--primary)' }}>{rx.medicine} ({rx.dosage})</div>
                    <div style={{ fontSize: '0.875rem' }}>Prescribed by {rx.doctorName}</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.6 }}>ID: {rx._id}</div>
                  </div>

                  {rx.dispensed ? (
                    <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>✔ Dispensed</span>
                  ) : (
                    <button className="btn-primary" onClick={() => dispense(rx._id)}>Dispense</button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
