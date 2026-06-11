import React, { useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import axios from 'axios'
import 'react-toastify/dist/ReactToastify.css'

const KERALA_DISTRICTS = [
  "Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod",
  "Kollam", "Kottayam", "Kozhikode", "Malappuram", "Palakkad",
  "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad"
];

// Guest range configurations mapping to internal scalar multipliers
const GUEST_RANGES = [
  { label: "50 - 150 guests", multiplier: 1.0 },
  { label: "150 - 350 guests", multiplier: 1.2 },
  { label: "350 - 500 guests", multiplier: 1.5 },
  { label: "500 - 750 guests", multiplier: 1.8 },
  { label: "750 - 1000 guests", multiplier: 2.2 },
  { label: "1000 - 1500 guests", multiplier: 2.8 },
  { label: "1500 - 2000 guests", multiplier: 3.5 },
  { label: "2000 - 3000 guests", multiplier: 4.5 }
];

const Form = () => {
  const [categories, setCategories] = useState([]);
  const [allEventTypes, setAllEventTypes] = useState([]);
  const [filteredEventTypes, setFilteredEventTypes] = useState([]);

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', category: '', eventType: '',
    eventDate: '', timeOfDay: '', district: '', guestCount: '', message: ''
  });

  useEffect(() => {
    const fetchEventStructures = async () => {
      try {
        const [catRes, typeRes] = await Promise.all([
          axios.get('http://localhost:5000/api/categories'),
          axios.get('http://localhost:5000/api/event-types')
        ]);
        setCategories(catRes.data);
        setAllEventTypes(typeRes.data);
      } catch (err) {
        console.error("Failed to load database fields:", err);
      }
    };
    fetchEventStructures();
  }, []);

  useEffect(() => {
    if (formData.category) {
      const filtered = allEventTypes.filter(type => {
        const parentId = type.category?._id || type.category;
        return String(parentId) === String(formData.category);
      });
      setFilteredEventTypes(filtered);
    } else {
      setFilteredEventTypes([]);
    }
  }, [formData.category, allEventTypes]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'category') {
      setFormData(prev => ({ ...prev, category: value, eventType: '' }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1. Locate selected sub-type configurations to find base price metrics
      const matchingType = allEventTypes.find(t => String(t._id) === String(formData.eventType));
      const baseCost = Number(matchingType?.basePrice || 100000);

      // 2. Extract dynamic target factor scaling variables
      const scaleMatch = GUEST_RANGES.find(r => r.label === formData.guestCount);
      const guestScaleFactor = scaleMatch ? scaleMatch.multiplier : 1.0;

      // 3. Auto-calculate budget in the background to fulfill database schema requirements
      const explicitCalculatedBudget = Math.round(baseCost * guestScaleFactor);

      const submissionPayload = {
        ...formData,
        maxBudget: explicitCalculatedBudget
      };

      const res = await axios.post('http://localhost:5000/api/inquiries', submissionPayload);

      if (res.status === 201 || res.status === 200) {
        toast.success('✨ Your premier inquiry has been registered successfully!', {
          position: 'top-center',
          autoClose: 4000,
        });
        setFormData({
          name: '', email: '', phone: '', category: '', eventType: '',
          eventDate: '', timeOfDay: '', district: '', guestCount: '', message: ''
        });
      }
    } catch (err) {
      console.error("Submission blocked by server API:", err);
      toast.error(err.response?.data?.message || err.response?.data?.error || 'Validation Pipeline Failure.');
    }
  };

  // --- Widescreen Design System Style Configurations ---
  const containerStyle = {
    maxWidth: '1350px',
    width: '95%',
    margin: '40px auto',
    padding: '50px 60px',
    background: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0px 10px 40px rgba(0, 0, 0, 0.04)',
    border: '1px solid #eaedf1',
    fontFamily: '"Inter", "Segoe UI", sans-serif'
  };

  const headerSectionStyle = {
    borderBottom: '2px solid #34699c',
    paddingBottom: '20px',
    marginBottom: '40px'
  };

  const titleStyle = {
    fontSize: '28px',
    fontWeight: '700',
    color: '#1e293b',
    letterSpacing: '-0.5px',
    margin: '0 0 6px 0'
  };

  const subtitleStyle = {
    fontSize: '14px',
    color: '#64748b',
    margin: '0'
  };

  const gridContainerStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    columnGap: '80px',
    rowGap: '28px',
    alignItems: 'start'
  };

  const rowStyle = {
    display: 'grid',
    gridTemplateColumns: '160px 1fr',
    alignItems: 'center',
    gap: '16px'
  };

  const labelStyle = {
    fontSize: '14px',
    fontWeight: '600',
    color: '#475569',
    textAlign: 'left'
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    fontSize: '14px',
    color: '#334155',
    backgroundColor: '#f8fafc',
    border: '1px solid #cbd5e1',
    borderRadius: '6px',
    transition: 'all 0.2s ease',
    outline: 'none'
  };

  const fullWidthRowStyle = {
    gridColumn: '1 / span 2',
    display: 'grid',
    gridTemplateColumns: '160px 1fr',
    alignItems: 'start',
    gap: '16px',
    marginTop: '12px'
  };

  const actionRowStyle = {
    gridColumn: '1 / span 2',
    display: 'flex',
    justifyContent: 'flex-end',
    borderTop: '1px solid #e2e8f0',
    paddingTop: '28px',
    marginTop: '16px'
  };

  const buttonStyle = {
    padding: '14px 40px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#ffffff',
    backgroundColor: '#34699c',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(52, 105, 156, 0.25)',
    transition: 'background-color 0.2s'
  };

  return (
    // 🎯 FIX APPLIED HERE: Added id="contact" to the root wrapper of this file
    <section id="contact" style={{ padding: '20px', backgroundColor: '#f1f5f9', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div style={containerStyle}>

        <div style={headerSectionStyle}>
          <h1 style={titleStyle}>Form Elements</h1>
          <p style={subtitleStyle}>Provide details to customize your premium event environment.</p>
        </div>

        <form onSubmit={handleSubmit} style={gridContainerStyle}>

          {/* Item 1: Name */}
          <div style={rowStyle}>
            <label style={labelStyle}>Your Name</label>
            <input name="name" value={formData.name} onChange={handleChange} type="text" placeholder="John Cena" required style={inputStyle} />
          </div>

          {/* Item 2: Event Category */}
          <div style={rowStyle}>
            <label style={labelStyle}>Event Category</label>
            <select name="category" value={formData.category} onChange={handleChange} required style={inputStyle}>
              <option value="" disabled hidden>Select Category</option>
              {categories.map(cat => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Item 3: Email */}
          <div style={rowStyle}>
            <label style={labelStyle}>Email Address</label>
            <input name="email" value={formData.email} onChange={handleChange} type="email" placeholder="john@gmail.com" required style={inputStyle} />
          </div>

          {/* Item 4: Event Sub-Type */}
          <div style={rowStyle}>
            <label style={labelStyle}>Event Sub-Type</label>
            <select name="eventType" value={formData.eventType} onChange={handleChange} disabled={!formData.category} required style={inputStyle}>
              <option value="" disabled hidden>{formData.category ? "Select Type" : "Choose Category First"}</option>
              {filteredEventTypes.map(type => (
                <option key={type._id} value={type._id}>
                  {type.name} (₹{Number(type.basePrice || 0).toLocaleString('en-IN')})
                </option>
              ))}
            </select>
          </div>

          {/* Item 5: Phone */}
          <div style={rowStyle}>
            <label style={labelStyle}>Phone Number</label>
            <input name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="9876543210" required style={inputStyle} />
          </div>

          {/* Item 6: District Location */}
          <div style={rowStyle}>
            <label style={labelStyle}>District Location</label>
            <select name="district" value={formData.district} onChange={handleChange} required style={inputStyle}>
              <option value="" disabled hidden>Select District</option>
              {KERALA_DISTRICTS.map(dist => (
                <option key={dist} value={dist}>{dist}</option>
              ))}
            </select>
          </div>

          {/* Item 7: Calendar Date */}
          <div style={rowStyle}>
            <label style={labelStyle}>Calendar Date</label>
            <input name="eventDate" value={formData.eventDate} onChange={handleChange} type="date" required style={inputStyle} />
          </div>

          {/* Item 8: Guest Volume Selection */}
          <div style={rowStyle}>
            <label style={labelStyle}>Guest Volume</label>
            <select name="guestCount" value={formData.guestCount} onChange={handleChange} required style={inputStyle}>
              <option value="" disabled hidden>Select Range</option>
              {GUEST_RANGES.map(range => (
                <option key={range.label} value={range.label}>{range.label}</option>
              ))}
            </select>
          </div>

          {/* Item 9: Timing Window */}
          <div style={rowStyle}>
            <label style={labelStyle}>Timing Window</label>
            <select name="timeOfDay" value={formData.timeOfDay} onChange={handleChange} required style={inputStyle}>
              <option value="" disabled hidden>Select Layout Window</option>
              <option value="Morning">Morning Session</option>
              <option value="Evening">Evening Session</option>
              <option value="Night">Night Session</option>
            </select>
          </div>

          {/* Empty element cell to guarantee grid consistency */}
          <div></div>

          {/* Description Textarea Row */}
          <div style={fullWidthRowStyle}>
            <label style={{ ...labelStyle, pt: '6px' }}>Textarea Notes</label>
            <textarea name="message" value={formData.message} onChange={handleChange} rows="4" placeholder="Tell us more about your premium visions..." style={{ ...inputStyle, resize: 'none' }} />
          </div>

          {/* Action Row */}
          <div style={actionRowStyle}>
            <button type="submit" style={buttonStyle}>Submit </button>
          </div>

        </form>
      </div>
      <ToastContainer />
    </section>
  )
}

export default Form;