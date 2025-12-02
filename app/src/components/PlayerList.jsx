import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Player from './Player';
import players from '../players';

const PlayersList = () => {
  const containerStyle = {
    padding: '20px',
    backgroundColor: '#f8f9fa',
    minHeight: '100vh'
  };

  const titleStyle = {
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: '30px',
    fontWeight: 'bold',
    fontSize: '2.5rem'
  };

  return ( 
    <Container style={containerStyle}>
      <h1 style={titleStyle}> Tunisian Football Players</h1>
      <Row className="justify-content-center">
        {players.map((player, index) => (
          <Col key={index} xm={15}  md={6} lg={4} className="mb-3">
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default PlayersList;