import React from "react";
import ChartLayout from "../layouts/ChartLayout";
import useAlbums from "../hooks/useAlbums";

function AlbumsPage() {
  const albumsQuery = useAlbums();
  return (
    <div className="pt-10 flex flex-col gap-3">
      <h1 className="text-xl text-white">Albums</h1>
      <ChartLayout
        hook={albumsQuery}
        renderItem={(album) => (
          <div key={album.id}>
            <img src={album.cover_medium} alt={album.title} />
          </div>
        )}
      />
    </div>
  );
}

export default AlbumsPage;
