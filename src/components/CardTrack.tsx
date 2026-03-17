import { useState } from "react";
import type { TrackType } from "../types";
import { Preloader } from "./Preloader";

interface CardTrackProps {
  store: TrackType[];
}

export const CardTrack: React.FC<CardTrackProps> = ({ store }) => {
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<TrackType | null>(null);

  return (
    <main>
      <div className="flex gap-20">
        <ul>
          {store.map((track) => {
            return (
              <li
                key={track.id}
                className={
                  track.id === activeTrackId ? "border border-gray-300 p-4" : ""
                }
                onClick={() => {
                  setActiveTrackId(track.id);

                  fetch(
                    "https://musicfun.it-incubator.app/api/1.0/playlists/tracks/" +
                      track.id,
                    {
                      headers: {
                        "api-key": "5f72edfe-95b4-47e2-a104-5fec8f0a3236",
                      },
                    }
                  )
                    .then((res) => res.json())
                    .then((json) => {
                      console.log(json);

                      setSelectedTrack(json.data);
                    });
                }}
              >
                <div className="w-68 truncate">{track.attributes.title}</div>
                <audio
                  src={track.attributes.attachments[0].url}
                  controls
                ></audio>
              </li>
            );
          })}
        </ul>

        <div className="">
          <h2>Details</h2>
          {selectedTrack === null ? (
            "Track is not selected"
          ) : (
            <div className="">
              <h3>{selectedTrack.attributes.title}</h3>
              <h4>Lyrics</h4>
              <p>{selectedTrack.attributes.lyrics ?? "No Lyrics"}</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
