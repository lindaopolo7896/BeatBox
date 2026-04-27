import React from "react";
import ChartLayout from "../layouts/ChartLayout";
import useTracks from "../hooks/useTracks";
import TrackCard from "../components/HomeComponents/TrackCard";
import { useState } from "react";

function TracksPage() {
  const tracksQuery = useTracks();
  const [active, setActive] = useState(null);
  return (
    <div className="pt-20 flex flex-col gap-2">
      <h1 className="text-white font-bold text-xl">Tracks</h1>
      <ChartLayout
        hook={tracksQuery}
        renderItem={(track) => (
          <TrackCard
            key={track.id}
            img={track.album.cover_medium}
            artist={track.artist.name}
            track={track.title}
            onClick={() => setActive(track.id)}
            active={active === track.id}
          />
        )}
      />
    </div>
  );
}

export default TracksPage;
