import { Card, Col, Row, Typography, Avatar, Tag, Button } from "antd";
import { GithubOutlined, ExportOutlined } from "@ant-design/icons";
import { tools } from "../data/tools";
import "./home.css";

const { Title, Paragraph, Text } = Typography;

const Home = () => {
  return (
    <div className="home-container">
      {/* 个人介绍区域 */}
      <Card className="intro-card">
        <Row gutter={[24, 24]} align="middle">
          <Col xs={24} md={8} className="avatar-section">
            <Avatar
              size={120}
              className="avatar"
              src="https://avatars.githubusercontent.com/Makaron131"
              alt="Makaron131"
            />
          </Col>
          <Col xs={24} md={16}>
            <Title level={2} className="name">
              Makaron131
            </Title>
            <Paragraph className="bio">前端工程师</Paragraph>
            <div className="contact-links">
              <Button
                type="text"
                icon={<GithubOutlined />}
                href="https://github.com/Makaron131"
                target="_blank"
              >
                GitHub
              </Button>
            </div>
          </Col>
        </Row>
      </Card>

      {/* 工具列表 */}
      <Title level={3} className="tools-title">
        我的工具
      </Title>
      <Row gutter={[20, 20]}>
        {tools.map((tool) => (
          <Col xs={24} sm={12} lg={8} key={tool.url + tool.name}>
            <Card
              className="tool-card"
              hoverable
              onClick={() =>
                window.open(tool.url, "_blank", "noopener,noreferrer")
              }
            >
              <div className="tool-header">
                <Title level={4} className="tool-name">
                  {tool.name}
                </Title>
                <ExportOutlined className="tool-icon" />
              </div>
              <Paragraph className="tool-desc">{tool.desc}</Paragraph>
              {tool.tags && tool.tags.length > 0 && (
                <div className="tool-tags">
                  {tool.tags.map((tag) => (
                    <Tag key={tag} className="tool-tag">
                      {tag}
                    </Tag>
                  ))}
                </div>
              )}
              <Text type="secondary" className="tool-url">
                {tool.url}
              </Text>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Home;
