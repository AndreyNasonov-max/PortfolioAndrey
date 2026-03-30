import { useEffect, useState } from "react";

export default function Home() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch("/profile.json")
      .then(res => res.json())
      .then(data => setProfile(data));
  }, []);

  if (!profile) return <p>Loading...</p>;

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>{profile.name}</h1>
      <h2>{profile.title}</h2>

      <p><strong>Last updated:</strong> {profile.updatedAt}</p>
    </div>
  );
}