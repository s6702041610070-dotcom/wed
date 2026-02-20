import React, { useState } from 'react';

function CEDForm() {

  const [formData, setFormData] = useState({
    title: '',
    firstName: '',
    lastName: '',
    university: '',
    faculty: '',
    academicYear: ''
  });

  // ✨ เพิ่ม State สำหรับเช็กว่าติ๊ก "ฉันไม่ใช่หุ่นยนต์" หรือยัง (ค่าเริ่มต้นคือ false)
  const [isNotRobot, setIsNotRobot] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault(); 
    window.alert("Registration successfully! 🎉\nข้อมูลของคุณถูกบันทึกแล้ว!"); 
  };

  return (
    <div style={pageStyle}>
      <div style={wrapperStyle}>
        
        {/* === การ์ดที่ 1: ฝั่งกรอกข้อมูล === */}
        <div style={cardStyle}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={headerTitleStyle}>Student Registration</h2>
            <p style={{ color: '#6c757d', marginTop: '10px' }}>
              Please fill out your university information completely.
            </p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div style={rowStyle}>
              <div style={{ flex: '1', minWidth: '100px' }}>
                <label style={labelStyle}>Title</label>
                <select name="title" value={formData.title} onChange={handleChange} style={inputStyle} required>
                  <option value="">Select...</option>
                  <option value="Mr.">Mr. (นาย)</option>
                  <option value="Miss">Miss (นางสาว)</option>
                </select>
              </div>
              <div style={{ flex: '2', minWidth: '150px' }}>
                <label style={labelStyle}>First Name</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} style={inputStyle} placeholder="First Name" required />
              </div>
              <div style={{ flex: '2', minWidth: '150px' }}>
                <label style={labelStyle}>Last Name</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} style={inputStyle} placeholder="Last Name" required />
              </div>
            </div>

            <div style={rowStyle}>
              <div style={{ flex: '1', minWidth: '200px' }}>
                <label style={labelStyle}>University</label>
                <select name="university" value={formData.university} onChange={handleChange} style={inputStyle} required>
                  <option value="">-- Select University --</option>
                  <option value="Mahidol University">Mahidol University</option>
                  <option value="King Mongkut's University of Technology North Bangkok">King Mongkut's University of Technology North Bangkok</option>
                  <option value="Rajamangala University of Technology Thanyaburi">Rajamangala University of Technology Thanyaburi</option>
                  <option value="Bangkok University">Bangkok University</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div style={rowStyle}>
              <div style={{ flex: '2', minWidth: '200px' }}>
                <label style={labelStyle}>Faculty</label>
                <input type="text" name="faculty" value={formData.faculty} onChange={handleChange} style={inputStyle} placeholder="e.g., Engineering, Science, Business" required />
              </div>
              <div style={{ flex: '1', minWidth: '100px' }}>
                <label style={labelStyle}>Academic Year</label>
                <select name="academicYear" value={formData.academicYear} onChange={handleChange} style={inputStyle} required>
                  <option value="">-- Select Year --</option>
                  <option value="1">Year 1</option>
                  <option value="2">Year 2</option>
                  <option value="3">Year 3</option>
                  <option value="4">Year 4</option>
                </select>
              </div>
            </div>

            <hr style={{ margin: '40px 0', border: 'none', borderTop: '1px solid #e0e0e0' }} />

            {/* ✨ เพิ่มส่วนกล่องติ๊ก "ฉันไม่ใช่หุ่นยนต์" ตรงนี้ */}
            <div style={checkboxContainerStyle}>
              <input 
                type="checkbox" 
                id="robotCheck" 
                checked={isNotRobot} 
                onChange={(e) => setIsNotRobot(e.target.checked)} 
                required 
                style={checkboxStyle}
              />
              <label htmlFor="robotCheck" style={checkboxLabelStyle}>
                I am not a robot 🤖
              </label>
            </div>

            <div style={{ textAlign: 'center' }}>
              {/* ✨ อัปเดตปุ่ม: ผูกคำสั่ง disabled เข้ากับ isNotRobot */}
              <button 
                type="submit" 
                style={{
                  ...btnStyle,
                  opacity: isNotRobot ? 1 : 0.5, // ถ้ายังไม่ติ๊ก ปุ่มจะจางลง
                  cursor: isNotRobot ? 'pointer' : 'not-allowed' // เปลี่ยนเมาส์ชี้ให้ดูรู้ว่ากดไม่ได้
                }}
                disabled={!isNotRobot} // ปิดการทำงานปุ่มถ้ายังไม่ติ๊ก
              >
                Registration
              </button>
            </div>
          </form>
        </div>

        {/* === การ์ดที่ 2: ฝั่งแสดงข้อมูล (My Form) === */}
        <div style={cardStyle}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <h2 style={headerTitleStyle}>📄 My Form</h2>
            <p style={{ color: '#6c757d', marginTop: '10px' }}>
              Preview your information
            </p>
          </div>
          
          <div style={displayBoxStyle}>
            <p style={dataRowStyle}>
              <span style={dataLabelStyle}>Name:</span> 
              {formData.title || formData.firstName || formData.lastName 
                ? `${formData.title} ${formData.firstName} ${formData.lastName}` 
                : <span style={{color: '#aaa'}}>not yet specified</span>}
            </p>
            <p style={dataRowStyle}>
              <span style={dataLabelStyle}>University:</span> 
              {formData.university || <span style={{color: '#aaa'}}>not yet specified</span>}
            </p>
            <p style={dataRowStyle}>
              <span style={dataLabelStyle}>Faculty:</span> 
              {formData.faculty || <span style={{color: '#aaa'}}>not yet specified</span>}
            </p>
            <p style={dataRowStyle}>
              <span style={dataLabelStyle}>Academic Year:</span> 
              {formData.academicYear ? `Year ${formData.academicYear}` : <span style={{color: '#aaa'}}>not yet specified</span>}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

// --- ส่วนของการตกแต่ง (Styles) ---

const pageStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
  backgroundAttachment: 'fixed', 
  padding: '40px 20px',
  boxSizing: 'border-box'
};

const wrapperStyle = {
  display: 'flex',
  gap: '30px',        
  flexWrap: 'wrap',  
  justifyContent: 'center',
  width: '100%',
  maxWidth: '1200px'   
};

const cardStyle = {
  backgroundColor: '#ffffff', 
  padding: '50px',
  borderRadius: '24px',
  boxShadow: '0 20px 40px rgba(0,0,0,0.2)', 
  flex: '1 1 450px',    
  maxWidth: '600px',
  boxSizing: 'border-box'
};

const rowStyle = {
  display: 'flex',
  gap: '20px',
  marginBottom: '25px',
  flexWrap: 'wrap'
};

const labelStyle = {
  display: 'block',
  fontWeight: 'bold',
  color: '#4a4e69',
  marginBottom: '8px'
};

const inputStyle = {
  width: '100%',
  padding: '12px 15px',
  borderRadius: '10px',
  border: '1px solid #dcdcdc',
  backgroundColor: '#f8f9fa',
  fontSize: '1rem',
  boxSizing: 'border-box',
  outline: 'none' 
};

// ✨ สไตล์สำหรับ Checkbox หุ่นยนต์
const checkboxContainerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '25px',
  gap: '12px',
  padding: '15px',
  backgroundColor: '#f8f9fa',
  borderRadius: '10px',
  border: '1px solid #dcdcdc'
};

const checkboxStyle = {
  width: '22px',
  height: '22px',
  cursor: 'pointer'
};

const checkboxLabelStyle = {
  fontSize: '1.05rem',
  color: '#4a4e69',
  fontWeight: 'bold',
  cursor: 'pointer',
  userSelect: 'none' // ป้องกันการเผลอคลุมดำข้อความ
};

const headerTitleStyle = {
  color: '#2b2d42',
  fontWeight: '800',
  margin: '0',
  letterSpacing: '1px'
};

const btnStyle = {
  borderRadius: '50px',
  padding: '15px 40px',
  fontWeight: 'bold',
  fontSize: '1.15rem',
  color: '#fff',
  background: 'linear-gradient(to right, #667eea 0%, #764ba2 100%)',
  border: 'none',
  boxShadow: '0 4px 15px rgba(118, 75, 162, 0.4)',
  width: '100%',
  transition: 'all 0.3s ease' // ทำให้ตอนปุ่มสว่างขึ้นดูนุ่มนวล
};

const displayBoxStyle = {
  backgroundColor: '#f4f6fc',
  padding: '30px',
  borderRadius: '16px',
  border: '1px dashed #667eea'
};

const dataRowStyle = {
  fontSize: '1.1rem',
  marginBottom: '15px',
  color: '#333',
  borderBottom: '1px solid #e0e0e0',
  paddingBottom: '10px'
};

const dataLabelStyle = {
  fontWeight: 'bold',
  color: '#764ba2',
  marginRight: '10px',
  display: 'inline-block',
  minWidth: '130px'
};

export default CEDForm;