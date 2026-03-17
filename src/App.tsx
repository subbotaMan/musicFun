import "./App.css";

import type { TrackType } from "./types";

import { useEffect, useState } from "react";
import { CardTrack } from "./components/CardTrack";
import { Preloader } from "./components/Preloader";
import { Container } from "./components/Container";

import PreloaderImg from "./assets/my-loader.svg";
import PreloaderBg from "./assets/preloaderBg.jpg";

// const data = [
//   { id: 1, url: "https://prosearch.tribeofnoise.com/artists/show/84070/43981" },
//   { id: 2, url: "https://prosearch.tribeofnoise.com/artists/show/73248/43959" },
//   { id: 3, url: "https://prosearch.tribeofnoise.com/artists/show/37781/43915" },
// ];

function App() {
  const [tracks, setTracks] = useState<TrackType | null>(null);

  useEffect(() => {
    fetch("https://musicfun.it-incubator.app/api/1.0/playlists/tracks", {
      headers: {
        "api-key": "5f72edfe-95b4-47e2-a104-5fec8f0a3236",
      },
    })
      .then((res) => res.json())
      .then((tracks) => {
        setTracks(tracks.data);
      })
      .catch((e) => {
        console.error(`Ошибка загрузки ${e}`);
      });
  }, []);

  if (tracks === null) {
    return <Preloader bgImg={PreloaderBg} preloaderImg={PreloaderImg} />;
  }

  if (tracks.length === 0) {
    return <div>No tracks...</div>;
  }

  return (
    <>
      <Container>
        <CardTrack store={tracks} />
      </Container>
    </>
  );
}

export default App;
