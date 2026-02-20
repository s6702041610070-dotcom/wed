import './App.css'
import profile from './profile.jpg' 


function App() {
  return (
    <div className="app">
      <div className="card">
        <img src={profile} alt="profile" className="profile-img" />

        <h1 className="name">Luna Marie</h1>
        <p className="tagline">soft • vintage • dreamer</p>

        <div className="section">
          <h2>About Me</h2>
          <p>
            Hi! I'm Luna 🌷  
            I love vintage things, warm coffee, soft music and quiet mornings.
            This little website is a small corner that shows who I am.
          </p>
        </div>

        <div className="section">
          <h2>Hobbies</h2>
          <ul>
            <li>☕ Cafe hopping</li>
            <li>📷 Film photography</li>
            <li>📖 Reading old novels</li>
            <li>🎶 Indie & jazz music</li>
          </ul>
        </div>

        <div className="section">
          <h2>Contact</h2>
          <p>📧 luna.vintage@email.com</p>
          <p>📷 Instagram: @luna.soft</p>
        </div>

        <footer>
          © 2026 Luna Marie
        </footer>
      </div>
    </div>
  )
}

export default App