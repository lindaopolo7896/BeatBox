import React from "react";
import BaseQuery from "./BaseQuery";
import { fetchArtists } from "../apis/ArtistsApi";

function useArtists() {
  return BaseQuery(["artists"], fetchArtists);
}

export default useArtists;
