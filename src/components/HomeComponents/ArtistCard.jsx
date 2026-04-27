import React from "react";

function ArtistCard({ picture, name }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <img src={picture} alt={name} className="rounded-full" />
      <h3 className="text-white">{name}</h3>
    </div>
  );
}

export default ArtistCard;
