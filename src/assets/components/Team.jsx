import React from "react";

function TeamMembers({ img, title, paragraph, description, icon }) {
  return (
    <div>
      <img src={img} alt={title} />
      <h1>{title}</h1>
      <h2>{paragraph}</h2>
      <p>{description}</p>
      <h3>{icon}</h3>
    </div>
  );
}

export default TeamMembers;
