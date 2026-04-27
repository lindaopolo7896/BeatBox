import React, { useEffect } from "react";
import { FaPlay } from "react-icons/fa";
import { FaPause } from "react-icons/fa";
import { useState } from "react";

function TrackCard({ img, track, artist, onClick, active }) {
  const [play, setPlay] = useState(false);

  function handlePay() {
    setPlay((prev) => !prev);
  }

  useEffect(() => {
    if (!active) {
      setPlay(false);
    }
  }, [active]);
  return (
    <div
      className={`pt-3 pb-6 px-4 rounded-xl flex flex-col gap-2 ${
        active ? "bg-[#3A86FF]" : "hover:bg-[#3A86FF]"
      }`}
      onClick={() => {
        (handlePay(), onClick?.());
      }}
    >
      <div className="relative group ]">
        <img src={img} alt={track} className="rounded-xl" />
        <div
          className={`absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-lg p-4 rounded-full border border-white opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out cursor-pointer ${active ? "opacity-100" : ""}`}
        >
          {play ? (
            <FaPause className="text-white text-2xl " />
          ) : (
            <FaPlay className="text-white text-2xl " />
          )}
        </div>
      </div>
      <div>
        <h1 className="text-white">{track}</h1>
        <p className="text-[#dde2edcf]">{artist}</p>
      </div>
    </div>
  );
}

export default TrackCard;
