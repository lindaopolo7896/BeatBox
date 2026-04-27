import React, { useState, useEffect } from "react";
import usePlayLists from "../../hooks/usePlayLists";
import Loader from "../Loader";
import PlayCard from "./PlayCard";

function PlayListCard() {
  const { data, isLoading, error, isError } = usePlayLists();

  const [selectedGenre, setSelectedGenre] = useState(null);

  useEffect(() => {
    if (data?.data?.length) {
      setSelectedGenre(data.data[0]);
    }
  }, [data]);

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return <p>{error?.message}</p>;
  }

  console.log(data);

  return (
    <div className="p-6 flex flex-col gap-8 bg-[#141B2D] h-[690px] rounded-xl w-full max-w-md mt-6 ">
      <div>
        <PlayCard
          name={selectedGenre?.title}
          creator={selectedGenre?.user?.name}
          tracks_no={selectedGenre?.nb_tracks}
          fans_no={selectedGenre?.fans}
          public_type={selectedGenre?.public}
          image={selectedGenre?.picture}
        />
      </div>
      <div className="overflow-y-auto h-1/2 no-scrollbar flex flex-col gap-2 ">
        {data?.data?.map((playlist) => (
          <div
            key={playlist.id}
            onClick={() => setSelectedGenre(playlist)}
            className={`rounded-xl flex items-center px-3 py-1.5 gap-2 cursor-pointer transition-all duration-300 ease-in-out ${selectedGenre === playlist ? "bg-[#3A86FF]" : "hover:border-2 border-[#E2E8F0]"}`}
          >
            <img
              src={playlist.picture_small}
              alt={playlist.title}
              className="rounded-full"
            />
            <h1 className="text-white">{playlist.title}</h1>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlayListCard;
