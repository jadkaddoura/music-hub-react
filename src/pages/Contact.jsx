 function Contact() {
  return (
    <div className="page">
      <h1>About Music Hub</h1>
      <p>
        Music Hub is a simple React web application that helps users discover
        Arabic and English songs, view song information, and explore popular
        music apps.
      </p>

      <div className="about-box">
        <h2>Project Features</h2>
        <ul>
          <li>Browse Arabic and English songs</li>
          <li>Open songs directly on YouTube</li>
          <li>Explore music apps like Anghami and Spotify</li>
          <li>Responsive design for desktop and mobile</li>
        </ul>
      </div>

      <h1 className="contact-title">Suggest New Songs</h1>
      <p>
        Suggest a song that you would like to see added to Music Hub.
      </p>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="text" placeholder="Song Name" />
        <input type="text" placeholder="Artist Name" />
        <input type="text" placeholder="Song Language or Category" />
        <textarea placeholder="Why do you suggest this song?"></textarea>
        <button type="submit">Submit Suggestion</button>
      </form>
    </div>
  );
}

export default Contact;