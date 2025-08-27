import React from 'react';

export default function ProfileCard({ name, image, description }) {
  return (
    <article className="card" role="region" aria-label={`${name}'s profile`}>
      <img className="avatar" src={image} alt={`${name}'s photo`} loading="lazy" />
      <div className="content">
        <h2>{name}</h2>
        <p>{description}</p>
        <button className="btn" type="button">Connect</button>
      </div>
    </article>
  );
}
