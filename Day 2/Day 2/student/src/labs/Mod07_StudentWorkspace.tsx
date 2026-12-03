import React, { useState } from 'react';

export function Mod07_StudentWorkspace() {
  // 1. Single state object for 3+ controlled inputs
  const [formData, setFormData] = useState({
    studentName: '',
    usn: '',
    messType: 'North Indian Mess',
    foodRating: 'Good',
    hygieneCheck: false,
    comments: ''
  });

  const [submittedData, setSubmittedData] = useState<typeof formData | null>(null);

  // 2. ONE shared handleChange for text, select, and checkbox inputs
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // 3. onSubmit with e.preventDefault()
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedData(formData);
  };

  return (
    /* Wide page container */
    <div style={{ width: '90%', maxWidth: '1000px', margin: '20px auto', fontFamily: 'sans-serif' }}>
      <div style={{ background: '#fff', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h2 style={{ marginBottom: '20px' }}>🍽️ Hostel Mess Feedback Form</h2>

        <form onSubmit={handleSubmit}>
          {/* Grid layout to take advantage of the wide page */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Full Name</label>
              <input
                type="text"
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>USN</label>
              <input
                type="text"
                name="usn"
                value={formData.usn}
                onChange={handleChange}
                placeholder="Enter your USN"
                required
                style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Mess Block</label>
              <select
                name="messType"
                value={formData.messType}
                onChange={handleChange}
                style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              >
                <option value="North Indian Mess">North Indian Mess</option>
                <option value="South Indian Mess">South Indian Mess</option>
                <option value="Combo Mess">Combo Mess</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Food Quality</label>
              <select
                name="foodRating"
                value={formData.foodRating}
                onChange={handleChange}
                style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              >
                <option value="Excellent">Excellent</option>
                <option value="Good">Good</option>
                <option value="Average">Average</option>
                <option value="Needs Improvement">Needs Improvement</option>
              </select>
            </div>
          </div>

          <div style={{ marginTop: '15px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Suggestions / Issues</label>
            <textarea
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              placeholder="Write your feedback here..."
              rows={3}
              style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>

          <div style={{ margin: '15px 0' }}>
            <label>
              <input
                type="checkbox"
                name="hygieneCheck"
                checked={formData.hygieneCheck}
                onChange={handleChange}
                style={{ marginRight: '8px' }}
              />
              Dining area and utensils were clean
            </label>
          </div>

          <button
            type="submit"
            style={{
              background: '#2563eb',
              color: 'white',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Submit Feedback
          </button>
        </form>

        {/* Live React Form State Preview */}
        <div style={{ marginTop: '20px', padding: '16px', background: '#f8fafc', borderRadius: '8px' }}>
          <h3 style={{ marginTop: 0 }}>Live Form State</h3>
          <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
            {JSON.stringify(formData, null, 2)}
          </pre>
        </div>

        {submittedData && (
          <div style={{ marginTop: '16px', padding: '16px', background: '#ecfdf5', borderRadius: '8px' }}>
            <h3 style={{ marginTop: 0 }}>Submitted Feedback</h3>
            <p><strong>Name:</strong> {submittedData.studentName}</p>
            <p><strong>USN:</strong> {submittedData.usn}</p>
            <p><strong>Mess block:</strong> {submittedData.messType}</p>
            <p><strong>Food quality:</strong> {submittedData.foodRating}</p>
            <p><strong>Clean dining area:</strong> {submittedData.hygieneCheck ? 'Yes' : 'No'}</p>
            <p><strong>Suggestions:</strong> {submittedData.comments || 'None'}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Mod07_StudentWorkspace;