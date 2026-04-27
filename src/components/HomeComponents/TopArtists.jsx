import useArtists from "../../hooks/useArtists";
import Loader from "../Loader";
import ArtistCard from "./ArtistCard";
function TopArtists() {
  const { data, isLoading, isError, error } = useArtists();

  if (isLoading) {
    return (
      <div>
        <Loader />
      </div>
    );
  }

  if (isError) {
    return <p>{error.message}</p>;
  }

  const artists = data?.data.slice(0, 6);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between ">
        <h1 className="text-white text-xl">Top Artists</h1>
        <h1>See All</h1>
      </div>
      <div className="flex gap-8">
        {artists.map((artist) => (
          <ArtistCard
            key={artist.id}
            name={artist.name}
            picture={artist.picture}
          />
        ))}
      </div>
    </div>
  );
}

export default TopArtists;
