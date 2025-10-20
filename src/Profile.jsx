import React from 'react';

function Profile ({ name, image, profession }) {
    return (
        <div className='profile-card'>
            <img src={image} alt={name} className="profile-image" />
            <h2>{name}</h2>
            <p>{profession}</p>
        </div>
    );
}

export default Profile;  

