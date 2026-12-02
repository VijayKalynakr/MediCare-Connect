import React, { useState } from 'react';
import './App.css';

const DOCTORS_LIST = [
  {
    id: 1,
    name: 'Dr. Rajesh Deshpande',
    specialty: 'Cardiology',
    experience: '15 Years Exp.',
    hospital: 'Apollo Heart Institute, Pune',
    rating: '4.9 ⭐',
    fee: 800,
    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 2,
    name: 'Dr. Priya Nair',
    specialty: 'Dermatology',
    experience: '9 Years Exp.',
    hospital: 'SkinCare & Laser Clinic, Mumbai',
    rating: '4.8 ⭐',
    fee: 600,
    img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 3,
    name: 'Dr. Vikramaditya Joshi',
    specialty: 'Orthopedics',
    experience: '12 Years Exp.',
    hospital: 'Sahyadri Super Speciality, Pune',
    rating: '4.7 ⭐',
    fee: 700,
    img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 4,
    name: 'Dr. Neha Kulkarni',
    specialty: 'Pediatrics',
    experience: '10 Years Exp.',
    hospital: 'Rainbow Children Hospital, Nashik',
    rating: '4.9 ⭐',
    fee: 500,
    img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 5,
    name: 'Dr. Siddharth Verma',
    specialty: 'Dental',
    experience: '8 Years Exp.',
    hospital: 'SmileCraft Dental Studio, Mumbai',
    rating: '4.8 ⭐',
    fee: 450,
    img: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 6,
    name: 'Dr. Anjali Menon',
    specialty: 'Cardiology',
    experience: '14 Years Exp.',
    hospital: 'Fortis Healthcare, Bengaluru',
    rating: '4.9 ⭐',
    fee: 850,
    img: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=400&q=80'
  }
];

function App() {
  const [selectedSpec, setSelectedSpec] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [showMyApts, setShowMyApts] = useState(false);
  const [patient, setPatient] = useState({ name: '', phone: '', date: '', slot: '10:30 AM' });

  const specialties = ['All', 'Cardiology', 'Dermatology', 'Orthopedics', 'Pediatrics', 'Dental'];

  const filteredDoctors = DOCTORS_LIST.filter(doc => {
    const matchesSpec = selectedSpec === 'All' || doc.specialty === selectedSpec;
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doc.hospital.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSpec && matchesSearch;
  });

  const handleBookAppointment = (e) => {
    e.preventDefault();
    const newApt = {
      id: Date.now(),
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      patientName: patient.name,
      date: patient.date,
      slot: patient.slot
    };
    setAppointments([...appointments, newApt]);
    alert(`✅ Appointment confirmed with ${selectedDoctor.name} on ${patient.date} at ${patient.slot}`);
    setSelectedDoctor(null);
    setPatient({ name: '', phone: '', date: '', slot: '10:30 AM' });
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">MediCare <span>Connect</span></div>
        <button className="appointments-btn" onClick={() => setShowMyApts(true)}>
          📅 My Appointments ({appointments.length})
        </button>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <h1>Trusted Healthcare, Just a Click Away</h1>
        <p>Find experienced specialists, compare consultation fees, and book instant clinic appointments.</p>
        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Search doctor name or hospital..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      {/* Doctors Directory */}
      <main className="container">
        <div className="header-row">
          <h2>Available Specialists</h2>
          <div className="specialty-tabs">
            {specialties.map(spec => (
              <button
                key={spec}
                className={`spec-btn ${selectedSpec === spec ? 'active' : ''}`}
                onClick={() => setSelectedSpec(spec)}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>

        <div className="doctors-grid">
          {filteredDoctors.map(doc => (
            <div key={doc.id} className="doctor-card">
              <div className="doc-top">
                <img src={doc.img} alt={doc.name} className="doc-avatar" />
                <div>
                  <span className="doc-spec">{doc.specialty}</span>
                  <h3 className="doc-name">{doc.name}</h3>
                  <p className="doc-exp">{doc.experience} • {doc.rating}</p>
                </div>
              </div>
              <p className="doc-details">🏥 {doc.hospital}</p>
              <div className="doc-footer">
                <div className="fee">₹{doc.fee} <span>Consultation</span></div>
                <button className="book-apt-btn" onClick={() => setSelectedDoctor(doc)}>
                  Book Slot
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Book Appointment Modal */}
      {selectedDoctor && (
        <div className="modal-overlay" onClick={() => setSelectedDoctor(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>Book Appointment</h3>
              <button onClick={() => setSelectedDoctor(null)} style={{ border: 'none', background: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>✖</button>
            </div>
            <p style={{ color: '#0284c7', fontWeight: '600', marginTop: '4px' }}>
              {selectedDoctor.name} ({selectedDoctor.specialty})
            </p>
            <form className="apt-form" onSubmit={handleBookAppointment}>
              <input
                type="text"
                placeholder="Patient Full Name"
                required
                value={patient.name}
                onChange={(e) => setPatient({ ...patient, name: e.target.value })}
              />
              <input
                type="tel"
                placeholder="Mobile Number"
                required
                value={patient.phone}
                onChange={(e) => setPatient({ ...patient, phone: e.target.value })}
              />
              <input
                type="date"
                required
                value={patient.date}
                onChange={(e) => setPatient({ ...patient, date: e.target.value })}
              />
              <select
                value={patient.slot}
                onChange={(e) => setPatient({ ...patient, slot: e.target.value })}
              >
                <option>10:30 AM</option>
                <option>12:00 PM</option>
                <option>04:30 PM</option>
                <option>07:00 PM</option>
              </select>
              <button type="submit" className="book-apt-btn" style={{ padding: '12px', marginTop: '6px' }}>
                Confirm Appointment (₹{selectedDoctor.fee})
              </button>
            </form>
          </div>
        </div>
      )}

      {/* My Appointments Modal */}
      {showMyApts && (
        <div className="modal-overlay" onClick={() => setShowMyApts(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3>Booked Appointments</h3>
              <button onClick={() => setShowMyApts(false)} style={{ border: 'none', background: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>✖</button>
            </div>
            {appointments.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#64748b', padding: '20px 0' }}>No appointments booked yet.</p>
            ) : (
              appointments.map(apt => (
                <div key={apt.id} className="apt-item">
                  <strong>{apt.doctorName}</strong> <span style={{ fontSize: '0.8rem', color: '#0284c7' }}>({apt.specialty})</span>
                  <div style={{ fontSize: '0.85rem', color: '#475569', marginTop: '4px' }}>
                    Patient: {apt.patientName} • 📅 {apt.date} at {apt.slot}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 MediCare Connect • OJT Web Development Portfolio Project</p>
      </footer>
    </div>
  );
}

export default App;