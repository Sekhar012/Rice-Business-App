import React from 'react';
import { Card, Container, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const StatsSection = () => {
  const stats = [
    {
      title: '5,000+',
      subtitle: 'METRIC TON PER DAY RICE PROCESSING & PACKING CAPACITY',
      description: 'Staying ahead of the curve to produce the best quality Indian Basmati',
      bg: 'light',
    },
    {
      title: '650,000+',
      subtitle: 'METRIC TON OF YEARLY EXPORTS',
      description: 'Strong performance & timely delivery honouring commitments across the world',
      bg: 'white',
    },
    {
      title: '93+',
      subtitle: 'COUNTRY PRESENCE AROUND THE WORLD',
      description: 'Indian Basmati Rice deserves the world’s attention and with Supple Tek driving its expansion, it has captivated the global markets.',
      bg: 'light',
    },
  ];

  return (
    <Container className="my-5 shadow">
      <Row className="g-4">
        {stats.map((stat, index) => (
          <Col md={4} key={index}>
            <Card
              className="h-100 text-center border-0 shadow-sm p-3"
              style={{
                borderRadius: '1rem',
                backgroundColor: index % 2 === 0 ? '#f8f9fa' : '#ffffff',
                transition: 'transform 0.2s ease-in-out',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.03)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <Card.Body>
                <Card.Title
                  style={{
                    fontSize: '2.5rem',
                    color: '#0056b3',
                    fontWeight: '700',
                  }}
                >
                  {stat.title}
                </Card.Title>
                <Card.Subtitle
                  className="mb-3 text-uppercase fw-bold"
                  style={{
                    fontSize: '0.85rem',
                    color: '#000',
                  }}
                >
                  {stat.subtitle}
                </Card.Subtitle>
                <Card.Text style={{ color: '#555' }}>{stat.description}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default StatsSection;