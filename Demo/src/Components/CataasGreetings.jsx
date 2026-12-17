import React, { useState } from "react";

const CataasGreetings = ({
  pageTitle,
  name,
  cemail = "author@example.com",
  bio = "Try",
  aboutme,
  contactNumber = "Number",
}) => {
  const [fname] = useState(name || "Author");
  const [comemail] = useState(cemail);
  const [combio] = useState(bio);
  const [about, setAbout] = useState(aboutme ?? "");
  const [contact, setContact] = useState(contactNumber);

  if (pageTitle !== "Cataas Page") {
    return null;
  }

  return (
    <div>
      <h1>Welcome to {pageTitle}!</h1>
      <h3>Greetings from: {fname}</h3>
      <input
        type="text"
        value={about}
        onChange={(e) => setAbout(e.target.value)}
        placeholder="Update note"
      />
      <h2>{about}</h2>
    </div>
  );
};

export default CataasGreetings;