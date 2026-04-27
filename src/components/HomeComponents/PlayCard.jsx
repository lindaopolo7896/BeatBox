import React from "react";

function PlayCard({ name, creator, tracks_no, fans_no, public_type, image }) {
  return (
    <div className="bg-gradient-to-b from-[#3A86FF] to-[#141B2D] p-4 flex flex-col items-center justify-center gap-2 rounded-xl border border-[#1E293B]">
      <div className="flex flex-col items-center justify-center gap-2">
        <img src={image} alt={name} className="rounded-full" />
        <h1 className="text-white text-2xl">{name}</h1>
        <p>by</p>
        <p className="text-white">{creator}</p>
      </div>
      <div className="flex items-center justify-between gap-5">
        <p>{public_type ? "Public" : "Private"}</p>
        <p>{tracks_no} Tracks</p>
        <p>{fans_no} Fans</p>
      </div>
      <button className="w-full p-2 bg-[#3A86FF] rounded-full font-bold">
        View PlayList
      </button>
    </div>
  );
}

export default PlayCard;
