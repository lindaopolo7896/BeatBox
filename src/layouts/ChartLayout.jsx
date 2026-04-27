import React from "react";
import Loader from "../components/Loader";

function ChartLayout({ hook, renderItem }) {
  const { data, isLoading, error, isError } = hook;

  if (isLoading) {
    return (
      <div className="m-auto h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (isError) {
    return <p>{error}</p>;
  }

  const items = data?.data || [];
  return (
    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-5 lg:gap-7">
      {items.map((item, index) => renderItem(item, index))}
    </div>
  );
}

export default ChartLayout;
