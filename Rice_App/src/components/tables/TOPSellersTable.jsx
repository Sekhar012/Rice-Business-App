
import React from "react";
import { Table, Progress, Typography, Tag } from "antd";
import { MailOutlined } from "@ant-design/icons";

const { Text } = Typography;

const getSatisfactionColor = (rate) => {
  if (rate >= 75) return { from: "#52c41a", to: "#a0d911" }; // green gradient
  if (rate >= 40) return { from: "#faad14", to: "#fadb14" }; // yellow-orange
  return { from: "#ff4d4f", to: "#ff7875" }; // red gradient
};

const TopSellersTable = ({ data }) => {
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      width: 120,
      render: (text) => <Text strong style={{ color: "#1890ff" }}>{text}</Text>,
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      width: 200,
      render: (email) => (
        <a href={`mailto:${email}`} style={{ color: "#722ed1" }}>
          <MailOutlined style={{ marginRight: 5 }} />
          {email}
        </a>
      ),
    },
    {
      title: "Country",
      dataIndex: "country",
      key: "country",
      width: 120,
      render: (country) => <Tag color="blue">{country}</Tag>,
    },
    {
      title: "Volume",
      dataIndex: "volume",
      key: "volume",
      width: 100,
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      width: 120,
      responsive: ["md"],
      render: (amount) => <Text strong>{`₹${amount.toLocaleString()}`}</Text>,
    },
    {
      title: "Satisfaction Rate",
      dataIndex: "satisfaction",
      key: "satisfaction",
      width: 180,
      render: (rate) => {
        const color = getSatisfactionColor(rate);
        return (
          <Progress
            percent={parseFloat(rate.toFixed(2))}
            size="small"
            strokeColor={{
              from: color.from,
              to: color.to,
            }}
          />
        );
      },
    },
  ];

  return (
    <div className="top-sellers-container">
      <h2 className="top-sellers-title">🔝 Top Sellers</h2>

      <Table
        dataSource={data}
        columns={columns}
        rowKey={(record, index) => index}
        pagination={{ pageSize: 8 }}
        bordered={false}
        size="middle"
        scroll={{ x: "max-content" }}
        className="modern-table"
      />

      <style>
        {`
          .top-sellers-container {
            padding: 24px;
            padding-top: 32px;
            max-width: 100%;
            overflow-x: auto;
          }

          @media (min-width: 993px) {
            .top-sellers-container {
              margin-left: 250px;
            }
          }

          .top-sellers-title {
            font-size: 1.8rem;
            font-weight: 700;
            margin-bottom: 1rem;
            background: linear-gradient(90deg, #1890ff, #722ed1);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .modern-table .ant-table {
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 2px 12px rgba(0,0,0,0.05);
          }

          .modern-table .ant-table-thead > tr > th {
            background: #fafafa;
            font-weight: 600;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          .modern-table .ant-table-tbody > tr:hover > td {
            background-color: #f0f5ff !important;
            transition: background-color 0.3s ease;
          }
        `}
      </style>
    </div>
  );
};

export default TopSellersTable;
