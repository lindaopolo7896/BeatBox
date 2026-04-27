import React from "react";
import BaseQuery from "./BaseQuery";
import { fetchPlayLists } from "../apis/PlaylistApi";

function usePlayLists() {
  return BaseQuery(["playlists"], fetchPlayLists);
}

export default usePlayLists;
