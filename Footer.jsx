
function Footer() {
  const currentYear = 2026; // ดึงปีปัจจุบันแบบอัตโนมัติ
  return (
    <footer style={footerStyle}>
      <hr />
      <p>จัดทำโดย: Suchada Chidkoksung</p>
    </footer>
  );
}

// ตกแต่งสไตล์เบื้องต้น (แบบ Inline Style)
const footerStyle = {
  textAlign: 'center',
  padding: '20px',
  marginTop: '50px',
  color: '#666',
};

export default Footer;