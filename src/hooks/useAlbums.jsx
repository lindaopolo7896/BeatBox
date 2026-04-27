import { fetchAlbums } from "../apis/AlbumsApi";
import BaseQuery from "./BaseQuery";

function useAlbums() {
  return BaseQuery(["albums"], fetchAlbums);
}

export default useAlbums;
