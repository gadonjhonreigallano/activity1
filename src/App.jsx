import heroImg from './assets/hero.png'
import './App.css'

function App() {
  return (
    <main className="portfolio">
      <header className="hero-section">
        <img src={heroImg} alt="Profile" className="profile-photo" />
        <div>
          <h1>Hi, I’m Jhon Rei Gadon</h1>
          <p>
            I am a student learning web development. I like building simple
            apps and trying new tools.
          </p>
        </div>
      </header>

      <section id="about" className="card">
        <h2>About Me</h2>
        <p>
          I am learning HTML, CSS and JavaScript. I want to make small projects
          and get better step by step.
        </p>

        <div className="subsection">
          <h3>Interests & Goals</h3>
          <ul>
            <li>Biggest accomplishment: Delivering a complete class project web app with UI and backend APIs.</li>
            <li>Area of interest: Web, AI, backend, and integration.</li>
            <li>Goal: Build scalable applications and contribute to real product features.</li>
          </ul>
        </div>
      </section>

      <section id="skills" className="card">
        <h2>Skills</h2>
        <div className="columns">
          <div>
            <h3>Languages</h3>
            <ul>
              <li>JavaScript</li>
              <li>HTML</li>
              <li>CSS</li>
            </ul>
          </div>
          <div>
            <h3>Tools</h3>
            <ul>
              <li>React</li>
              <li>Vite</li>
              <li>Git</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="projects" className="card">
        <h2>Projects</h2>
        <article>
          <h3>Simple Portfolio</h3>
          <p>Made this page to show what I know and what I like to learn.</p>
        </article>

        <article>
          <h3>Todo App</h3>
          <p>Built a small task tracker with add/remove feature.</p>
        </article>

        <article>
          <h3>Chat Bot</h3>
          <p>Connected a chat API to a web page for practice.</p>
        </article>
      </section>

      <section id="reflection" className="card">
        <h2>Reflection</h2>
        <ol>
          <li>Used React and CSS to make a simple web page.</li>
          <li>Easiest: adding text and sections.</li>
          <li>Hardest: making it look good on small screens.</li>
          <li>Want to learn: more JavaScript, frameworks, and backend.</li>
          <li>Future: build games, chat apps, and school tools.</li>
        </ol>
      </section>
    </main>
  )
}

export default App

