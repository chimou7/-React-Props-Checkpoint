import React from 'react';
import { Card } from 'react-bootstrap';

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  // Inline styles
  const cardStyle = {
    width: '18rem',
    margin: '15px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s ease-in-out',
    borderRadius: '15px',
    overflow: 'hidden'
  };

  const cardHeaderStyle = {
    backgroundColor: '#2c3e50',
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    padding: '10px'
  };

  const imageStyle = {
    height: '250px',
    objectFit: 'cover'
  };

  const infoStyle = {
    padding: '15px'
  };

  const statStyle = {
    backgroundColor: '#ecf0f1',
    padding: '8px',
    borderRadius: '5px',
    margin: '5px 0',
    fontWeight: 'bold'
  };

  return (
    <Card style={cardStyle} className="player-card">
      <Card.Header style={cardHeaderStyle}>
        #{jerseyNumber} - {name}
      </Card.Header>
      <Card.Img 
        variant="top" 
        src={imageUrl} 
        style={imageStyle}
        alt={`${name} playing for ${team}`}
      />
      <Card.Body style={infoStyle}>
        <div style={statStyle}>
          <strong>Team:</strong> {team}
        </div>
        <div style={statStyle}>
          <strong>Nationality:</strong> {nationality}
        </div>
        <div style={statStyle}>
          <strong>Age:</strong> {age}
        </div>
        <div style={statStyle}>
          <strong>Jersey Number:</strong> #{jerseyNumber}
        </div>
      </Card.Body>
    </Card>
  );
};

// Default props
Player.defaultProps = {
  name: "Unknown Player",
  team: "Free Agent",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/300x400?text=Player+Image"
};

export default Player;