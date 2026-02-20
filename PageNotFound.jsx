import { Link } from "react-router-dom"; // แก้ตัวสะกด Link (L ตัวใหญ่)

function PageNotFound() {
    return (

    <div>
        <h2 className="text-center">Page Not Found (404)</h2>
        <p>This is on such route/path</p>
        <Link to='/'>Back Home</Link>
    </div>
)
}

// --- สไตล์วินเทจ สีน้ำตาลอ่อน ---
const vintageContainer = {
    backgroundColor: '#fdf6e3', // สีน้ำตาลอ่อน/ครีม
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
};

const paperStyle = {
    backgroundColor: '#fffcf5',
    padding: '40px',
    border: '2px solid #d3c6aa',
    borderRadius: '8px',
    boxShadow: '5px 5px 15px rgba(0,0,0,0.1)',
    textAlign: 'center',
    maxWidth: '400px'
};

const titleStyle = {
    color: '#8b5e3c', // สีน้ำตาลเข้ม
    fontFamily: 'serif',
    marginBottom: '20px'
};

const textStyle = {
    color: '#a4917a',
    fontSize: '18px',
    marginBottom: '30px'
};

const buttonStyle = {
    display: 'inline-block',
    padding: '10px 20px',
    backgroundColor: '#8b5e3c',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '4px',
    fontWeight: 'bold'
};

export default PageNotFound;