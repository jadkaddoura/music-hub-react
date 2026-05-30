 import anghami from "../assets/anghamiimg.png";
import spotify from "../assets/Spotifyimg.jpg";

function Apps() {
  return (
    <div className="page">
      <h1>Top Music Apps</h1>
      <p>Explore popular music platforms used to listen to songs online.</p>

      <div className="cards">
        <a href="https://www.anghami.com/" target="_blank">
          <div className="card">
            <img src={anghami} alt="Anghami" />
            <h3>Anghami</h3>
            <p>Arabic and international music app.</p>
          </div>
        </a>

        <a href="https://open.spotify.com/" target="_blank">
          <div className="card">
            <img src={spotify} alt="Spotify" />
            <h3>Spotify</h3>
            <p>Global platform for music and podcasts.</p>
          </div>
        </a>
      </div>
    </div>
  );
}

export default Apps;