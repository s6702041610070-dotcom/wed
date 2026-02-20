import { Link } from "react-router-dom"
const headerStyle = {
    color: 'white',
    background: 'black',
    fonrsize: '24px',
    padding: '10px',
    textAlign: 'center'
  };
export default function Menu() {
  return(
    <div>
        <div style={{marginBottom:10}}>
        <Link style={{margin:5}} to='/'>
            <button className="btn btn-outline-primary">Home</button>
        </Link>
        <Link style={{margin:5}} to="/Education">
            <button className="btn btn-outline-primary">Education</button>
        </Link>
        <Link style={{margin:5}} to="/Activity">
            <button className="btn btn-outline-primary">Activity</button>
        </Link>
        </div>
        <div style={headerStyle}>
        <h1 style={{textAlign: 'center', fontSize: '24px'}}>My Website</h1>
        </div>
    </div>
  )
}
