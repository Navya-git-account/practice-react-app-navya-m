// src/components/ProfileContainer.jsx
import React from "react";
import ProfileCard from "./ProfileCard";

const ProfileContainer = () => {
  return (
    <div className="profile-container">
      <h1>User Profiles</h1>

      <div className="card-wrapper">
        <ProfileCard
          name="Alex"
          age={25}
          bio="A software engineer who loves hiking."
        />

        <ProfileCard
          name="Taylor"
          age={30}
          bio="A designer passionate about photography."
        />

        <ProfileCard
          name="Jordan"
          age={28}
          bio="A data analyst who enjoys traveling."
        />
      </div>
    </div>
  );
};

export default ProfileContainer;
