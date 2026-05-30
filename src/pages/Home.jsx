 function Home() {
  return (
    <div className="page">
      <section className="home-section">
        <h1>Music Hub</h1>

        <p className="home-subtitle">
          A simple React web application for discovering Arabic and English songs.
        </p>

        <p className="home-description">
          Music Hub allows users to browse selected songs, view song details,
          explore popular music apps, and access listening links in an organized
          and responsive interface.
        </p>

        <div className="project-info">
          <h2>Project Information</h2>

          <div className="info-grid">
            <div>
              <strong>Developed by</strong>
              <p>Jad Kaddoura</p>
            </div>

            <div>
              <strong>Course</strong>
              <p>CSCI390: Web Programming</p>
            </div>

            <div>
              <strong>Project</strong>
              <p>Phase 2</p>
            </div>

            <div>
              <strong>Technology</strong>
              <p>ReactJS</p>
            </div>

            <div>
              <strong>Focus</strong>
              <p>Responsive UI/UX Design</p>
            </div>
          </div>
        </div>

        <div className="features-box">
          <h2>Main Features</h2>

          <ul>
            <li>Browse Arabic and English songs</li>
            <li>View song details and lyric-style previews</li>
            <li>Explore music apps like Anghami and Spotify</li>
            <li>Access songs using direct YouTube links</li>
            <li>Responsive design for desktop and mobile screens</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default Home;