 function Lyrics() {
  const songs = [
    {
      title: "Sebtely Albii",
      artist: "Angham",
      language: "Arabic",
      duration: "4:20",
      category: "Arabic Pop",
      mood: "Emotional / Romantic",
      description:
        "This song talks about missing someone from the past and still feeling affected when their name is mentioned.",
      preview:
        "A short emotional preview: the song expresses memories, regret, and feelings that are still not forgotten.",
      link: "https://youtu.be/FabwxAvJodk?si=lpZkze3Yhlz61DIZ",
    },
    {
      title: "Ebtadina",
      artist: "Amr Diab",
      language: "Arabic",
      duration: "3:50",
      category: "Arabic Pop",
      mood: "Happy / Romantic",
      description:
        "This song has a positive romantic style and talks about beginning a beautiful love story.",
      preview:
        "A short preview: the song gives a feeling of happiness, love, and starting a new special moment.",
      link: "https://youtu.be/tJWeC-ueKfE?si=tdlt5u13UCrAv-Yl",
    },
    {
      title: "We Can't Be Friends",
      artist: "Ariana Grande",
      language: "English",
      duration: "3:40",
      category: "Pop",
      mood: "Sad / Calm",
      description:
        "This song expresses emotional distance, misunderstanding, and the difficulty of keeping a relationship normal.",
      preview:
        "A short preview: the song focuses on sadness, pretending, and waiting for love or acceptance.",
      link: "https://youtu.be/KNtJGQkC-WI?si=OtOl96NiUKejpC9B",
    },
    {
      title: "The Fate of Ophelia",
      artist: "Taylor Swift",
      language: "English",
      duration: "4:05",
      category: "Pop",
      mood: "Dramatic / Storytelling",
      description:
        "This song uses dramatic storytelling and emotional imagery to describe being saved from sadness and loneliness.",
      preview:
        "A short preview: the song presents strong emotions, fantasy-style images, and a story of rescue and change.",
      link: "https://youtu.be/ko70cExuzZM?si=WNa5mkC8lQHzZOPh",
    },
  ];

  return (
    <div className="page">
      <h1>Song Details</h1>
      <p>
        Explore details about each song, including artist, language, mood,
        category, and a short lyric-style preview.
      </p>

      <div className="lyrics-container">
        {songs.map((song, index) => (
          <div className="lyrics-box" key={index}>
            <h2>{song.title}</h2>

            <div className="song-details">
              <p><strong>Artist:</strong> {song.artist}</p>
              <p><strong>Language:</strong> {song.language}</p>
              <p><strong>Duration:</strong> {song.duration}</p>
              <p><strong>Category:</strong> {song.category}</p>
              <p><strong>Mood:</strong> {song.mood}</p>
            </div>

            <p className="song-description">{song.description}</p>

            <div className="preview-box">
              <h3>Lyric Preview</h3>
              <p>{song.preview}</p>
            </div>

            <a href={song.link} target="_blank" className="listen-btn">
              Listen on YouTube
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Lyrics;