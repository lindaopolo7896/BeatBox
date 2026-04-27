import React from "react";
import ChartLayout from "../layouts/ChartLayout";
import useArtists from "../hooks/useArtists";
import ArtistCard from "../components/HomeComponents/ArtistCard";

function ArtistsPage() {
  const artistsQuery = useArtists();

  return (
    <ChartLayout
      hook={artistsQuery}
      renderItem={(artist) => (
        <ArtistCard
          key={artist.id}
          name={artist.name}
          picture={artist.picture}
        />
      )}
    />
  );
}

export default ArtistsPage;
