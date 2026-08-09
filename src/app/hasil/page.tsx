"use client";

import React, { useEffect, useState } from "react";
import { Table, Tag, Typography, Card, Button } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import axios from "axios";

const { Title } = Typography;

export default function HasilBeasiswa() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const res = await axios.get("/api/applications");
      if (res.data.success) {
        setData(res.data.data);
      }
    } catch (error) {
      console.error("Gagal mengambil data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const columns = [
    {
      title: "No",
      key: "no",
      render: (text: any, record: any, index: number) => index + 1,
      width: 60,
    },
    {
      title: "Nama Lengkap",
      dataIndex: "name",
      key: "name",
      sorter: (a: any, b: any) => a.name.localeCompare(b.name),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "No HP",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Semester",
      dataIndex: "semester",
      key: "semester",
      align: "center" as const,
      sorter: (a: any, b: any) => a.semester - b.semester,
    },
    {
      title: "IPK",
      dataIndex: "gpa",
      key: "gpa",
      align: "center" as const,
      sorter: (a: any, b: any) => a.gpa - b.gpa,
      render: (gpa: number) => <strong>{Number(gpa).toFixed(2)}</strong>,
    },
    {
      title: "Pilihan Beasiswa",
      dataIndex: "scholarshipType",
      key: "scholarshipType",
      filters: [
        { text: "Beasiswa Akademik", value: "Beasiswa Akademik" },
        { text: "Beasiswa Non-Akademik", value: "Beasiswa Non-Akademik" },
      ],
      onFilter: (value: any, record: any) => record.scholarshipType === value,
      render: (type: string) => (
        <Tag color={type === "Beasiswa Akademik" ? "gold" : "purple"}>{type}</Tag>
      ),
    },
    {
      title: "Berkas",
      dataIndex: "documentPath",
      key: "documentPath",
      render: (path: string) =>
        path ? (
          <a href={path} target="_blank" rel="noopener noreferrer">
            Lihat File
          </a>
        ) : (
          <span style={{ color: "#999" }}>-</span>
        ),
    },
    {
      title: "Status Ajuan",
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        let color = "default";
        if (status === "Belum Diverifikasi") color = "warning";
        else if (status === "Diterima") color = "success";
        else if (status === "Ditolak") color = "error";
        
        return <Tag color={color}>{status}</Tag>;
      },
    },
  ];

  return (
    <div className="fade-in" style={{ padding: "20px 0" }}>
      <Card bordered={false} style={{ borderRadius: 16, boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <Title level={3} style={{ margin: 0 }}>
            Data Hasil Pengajuan
          </Title>
          <Button icon={<ReloadOutlined />} onClick={fetchApplications} loading={loading}>
            Refresh
          </Button>
        </div>
        
        <Table
          columns={columns}
          dataSource={data}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10, showSizeChanger: true }}
          scroll={{ x: 1000 }}
        />
      </Card>
    </div>
  );
}
