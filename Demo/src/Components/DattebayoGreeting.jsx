import React from 'react';
import { useState, useEffect } from 'react';

const DattebayoGreeting = ({ pageTitle, name }) => {
  const [note, setNote] = useState("Believe it!");

  return (
    <div>
      {pageTitle === "Dattebayo" && (
        <div>
          <h3>Greeting from: {name}</h3>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <p>{note}</p>
        </div>
      )}
    </div>
  );
};

export default DattebayoGreeting;