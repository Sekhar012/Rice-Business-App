import React from 'react';
import { Card, Row, Col, Typography, Tag } from 'antd';
import { Footer } from 'antd/es/layout/layout';

const { Title, Paragraph } = Typography;

const blogPosts = [
  {
    title: "5 Health Benefits of Eating Basmati Rice",
    image: "src/assets/blog1_img.webp",
    snippet: "Discover how basmati rice supports digestion, energy, and heart health...",
    author: "Team RiceWorld",
    date: "July 28, 2025",
    tags: ["Health", "Nutrition"],
  },
  {
    title: "Top 10 Rice Recipes You Must Try",
    image: "src/assets/blog2_img.jpg",
    snippet: "Explore delicious rice-based recipes from biryani to risotto.",
    author: "Chef Ananya",
    date: "July 20, 2025",
    tags: ["Recipe", "Cooking"],
  },
  {
    title: "How We Source Our Rice Directly from Farmers",
    image: "src/assets/blog3_img.jpg",
    snippet: "Learn about our sustainable sourcing model and partnerships with local farmers.",
    author: "Farmer Insights",
    date: "July 15, 2025",
    tags: ["Farming", "Sustainability"],
  },
];

const Blog = () => {
  return (
    <div style={{ padding: '60px 20px', background: '#f4f4f4' }}>
      <Title level={2} style={{ textAlign: 'center', color: '#2b7a0b', marginBottom: '40px' }}>
        From Our Blog
      </Title>
      
      <Row gutter={[24, 24]}>
        {blogPosts.map((post, index) => (
          <Col xs={24} sm={12} md={8} key={index}>
            <Card
              hoverable
              cover={<img alt={post.title} src={post.image} style={{ height: 200, objectFit: 'cover' }} />}
              style={{ borderRadius: 12 }}
            >
              <Title level={4}>{post.title}</Title>
              <Paragraph style={{ fontSize: '14px', color: '#555' }}>{post.snippet}</Paragraph>
              <Paragraph style={{ fontSize: '12px', color: '#999' }}>
                By <strong>{post.author}</strong> • {post.date}
              </Paragraph>
              <div>
                {post.tags.map((tag, i) => (
                  <Tag color="green" key={i}>{tag}</Tag>
                ))}
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Blog;

