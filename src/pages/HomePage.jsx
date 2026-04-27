import React from "react";
import PlayListCard from "../components/HomeComponents/PlayListCard";
import TopArtists from "../components/HomeComponents/TopArtists";

function HomePage() {
  return (
    <div className="w-full flex justify-between pr-10">
      <div>
        <TopArtists />
      </div>
      <PlayListCard />
    </div>
  );
}

export default HomePage;
