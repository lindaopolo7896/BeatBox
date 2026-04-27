import React from "react";
import BaseQuery from "./BaseQuery";
import { fetchTracks } from "../apis/TracksApi.JSX";

function useTracks() {
  return BaseQuery(["tracks"], fetchTracks);
}

export default useTracks;
