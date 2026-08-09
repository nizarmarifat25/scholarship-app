import React from "react";
import { Card, Col, Row, Typography, Space, Button } from "antd";
import { TrophyOutlined, StarOutlined } from "@ant-design/icons";
import Link from "next/link";

const { Title, Paragraph } = Typography;

export default function LandingPage() {
  return (
    <div className="fade-in" style={{ padding: "40px 0" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <Title level={1} style={{ fontSize: "3rem", marginBottom: 16 }}>
          Wujudkan Mimpimu dengan <span style={{ color: "#1677ff" }}>Beasiswa</span>
        </Title>
        <Paragraph style={{ fontSize: "1.2rem", color: "#555", maxWidth: 600, margin: "0 auto" }}>
          Portal resmi pendaftaran beasiswa untuk mahasiswa berprestasi. Pilih beasiswa yang sesuai dengan minat dan bakatmu.
        </Paragraph>
      </div>

      <Row gutter={[32, 32]} justify="center">
        <Col xs={24} md={10}>
          <Card
            className="hover-card"
            style={{ borderRadius: 16, overflow: "hidden", height: "100%" }}
            title={
              <Space>
                <TrophyOutlined style={{ color: "#faad14", fontSize: 24 }} />
                <span style={{ fontSize: "1.2rem", fontWeight: 600 }}>Beasiswa Akademik</span>
              </Space>
            }
            bordered={false}
          >
            <Paragraph>
              Beasiswa ini ditujukan bagi mahasiswa yang memiliki prestasi akademik gemilang dan konsisten mempertahankan nilai terbaiknya.
            </Paragraph>
            <div style={{ marginBottom: 24 }}>
              <strong>Syarat Utama:</strong>
              <ul>
                <li>IPK minimal 3.00</li>
                <li>Mahasiswa aktif semester 1-8</li>
                <li>Melampirkan transkrip nilai (PDF)</li>
              </ul>
            </div>
            <Link href="/daftar">
              <Button type="primary" size="large" style={{ width: "100%", borderRadius: 8 }}>
                Daftar Sekarang
              </Button>
            </Link>
          </Card>
        </Col>

        <Col xs={24} md={10}>
          <Card
            className="hover-card"
            style={{ borderRadius: 16, overflow: "hidden", height: "100%" }}
            title={
              <Space>
                <StarOutlined style={{ color: "#722ed1", fontSize: 24 }} />
                <span style={{ fontSize: "1.2rem", fontWeight: 600 }}>Beasiswa Non-Akademik</span>
              </Space>
            }
            bordered={false}
          >
            <Paragraph>
              Beasiswa ini diberikan kepada mahasiswa yang memiliki segudang prestasi di bidang olahraga, seni, maupun organisasi tingkat nasional atau internasional.
            </Paragraph>
            <div style={{ marginBottom: 24 }}>
              <strong>Syarat Utama:</strong>
              <ul>
                <li>IPK minimal 3.00</li>
                <li>Mahasiswa aktif semester 1-8</li>
                <li>Melampirkan sertifikat prestasi (JPG/PDF)</li>
              </ul>
            </div>
            <Link href="/daftar">
              <Button type="primary" size="large" style={{ width: "100%", borderRadius: 8 }}>
                Daftar Sekarang
              </Button>
            </Link>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
