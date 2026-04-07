import React from "react";

function Dashboard() {
  return (
    <div>
      <h2>News Portal Dashboard</h2>

      <a href="/local-users">Local Users</a>
      <br /><br />

      <a href="/users-api">Users API</a>
      <br /><br />

      <a href="/fake-posts">Fake API Posts</a>
    </div>
  );
}

export default Dashboard;