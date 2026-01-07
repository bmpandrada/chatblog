import React from "react";

function Container({ children, wide }) {
  const isNarrow = wide ? "" : "container--narrow";
  return <div class={`container py-md-5  ${isNarrow}`}>{children}</div>;
}

export default Container;
