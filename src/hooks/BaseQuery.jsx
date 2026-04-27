import React from "react";
import { useQuery } from "@tanstack/react-query";

function BaseQuery(queryKey, queryFn) {
  return useQuery({
    queryKey,
    queryFn,
  });
}

export default BaseQuery;
