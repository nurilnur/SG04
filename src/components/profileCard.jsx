import React from 'react'
import '../assets/css/todolist.css' ;
import avatar from '../assets/images/profile.jpeg' ;

const ProfileCard = () => {
  return (
    <div className="card profile-section">
        <div className="profile-header">
            <img src={avatar} alt="Avatar" class="avatar" />
            <div>
                <h2 id="name-display">Nuril Nur Hidayah</h2>
                <p className="role">Front-end Developer</p>
            </div>
        </div>
        <p className="bio">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorem
            voluptates eius nisi iusto error, quo illo, reprehenderit eum maiores
            facilis perspiciatis porro? Consequatur ad recusandae hic deleniti
            blanditiis quaerat obcaecati.
        </p>
    
        <button id="switch-mode" class="btn btn-secondary">
            🌙 Switch Mode
        </button>
    </div>
  );
};

export default ProfileCard
