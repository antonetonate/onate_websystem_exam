import React, { useState } from "react";

const DattebayoGreetings = ({ pageTitle, name, cemail, bio, aboutme }) => {
  const [fname, setFname] = useState("Author");
  const [comemail, setComemail] = useState(cemail || "author@example.com");
  const [combio, setCombio] = useState(bio || "Try");
  const [dattebayo, setDattebayo] = useState(aboutme || "");
  const [contact, setContact] = useState("Number");

  return (
    <>
      {pageTitle === "Dattebayo" && (
        <div>
          <h1>Welcome to {pageTitle} Page</h1>
          <h3>Greetings from: {name}</h3>
          <p>Author: {fname}</p>
          <p>Email: {comemail}</p>
          <p>Bio: {combio}</p>
          <input
            type="text"
            value={dattebayo}
            placeholder="Write something..."
            onChange={(e) => setDattebayo(e.target.value)}
          />
          {dattebayo && <h1>{dattebayo}</h1>}
        </div>
      )}

      {pageTitle === "Bible" && (
        <>
          <h3>Contact: {name}</h3>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
          <h1>{contact}</h1>
        </>
      )}
    </>
  );
};

export default DattebayoGreetings;