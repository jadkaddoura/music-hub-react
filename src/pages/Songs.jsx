 import { useState } from "react";
import img1 from "../assets/img1.webp";
import img2 from "../assets/img2.jpg";
import img6 from "../assets/img6.webp";
import img4 from "../assets/img4.jpg";

function Songs() {
  const songs = [
    {
      title: "Sebtely Albii",
      artist: "Angham",
      category: "Arabic",
      image: img1,
      link: "https://youtu.be/FabwxAvJodk?si=lpZkze3Yhlz61DIZ",
    },
    {
      title: "Ebtadina",
      artist: "Amr Diab",
      category: "Arabic",
      image: img2,
      link: "https://youtu.be/tJWeC-ueKfE?si=tdlt5u13UCrAv-Yl",
    },
    {
      title: "We Can't Be Friends",
      artist: "Ariana Grande",
      category: "English",
      image: img6,
      link: "https://youtu.be/KNtJGQkC-WI?si=OtOl96NiUKejpC9B",
    },
    {
      title: "The Fate of Ophelia",
      artist: "Taylor Swift",
      category: "English",
      image: img4,
      link: "https://youtu.be/ko70cExuzZM?si=WNa5mkC8lQHzZOPh",
    },
  ];

  const [search, setSearch] = useState("");

  const filteredSongs = songs.filter((song) =>
    song.title.toLowerCase().includes(search.toLowerCase()) ||
    song.artist.toLowerCase().includes(search.toLowerCase()) ||
    song.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <h1>Songs</h1>
      <p>Discover Arabic and English songs with direct listening links.</p>

      <input
        className="search-box"
        type="text"
        placeholder="Search by song, artist, or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="cards">
        {filteredSongs.map((song, index) => (
          <a href={song.link} target="_blank" key={index}>
            <div className="card">
              <img src={song.image} alt={song.title} />
              <h3>{song.title}</h3>
              <p>{song.artist}</p>
              <span>{song.category}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Songs;