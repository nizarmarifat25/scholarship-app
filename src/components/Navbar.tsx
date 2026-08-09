"use client";

import React from "react";
import { Layout, Menu, Button } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOutlined, FormOutlined, TableOutlined } from "@ant-design/icons";

const { Header } = Layout;

export default function Navbar() {
  const pathname = usePathname();

  const menuItems = [
    {
      key: "/",
      icon: <BookOutlined />,
      label: <Link href="/">Info Beasiswa</Link>,
    },
    {
      key: "/daftar",
      icon: <FormOutlined />,
      label: <Link href="/daftar">Daftar Beasiswa</Link>,
    },
    {
      key: "/hasil",
      icon: <TableOutlined />,
      label: <Link href="/hasil">Hasil Pengajuan</Link>,
    },
  ];

  return (
    <Header
      style={{
        display: "flex",
        alignItems: "center",
        background: "#ffffff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        padding: "0 24px",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", marginRight: "40px" }}>
        <div
          style={{
            width: 32,
            height: 32,
            background: "linear-gradient(135deg, #1677ff 0%, #1677ff88 100%)",
            borderRadius: "50%",
            marginRight: 12,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            fontWeight: "bold",
          }}
        >
          B
        </div>
        <h2 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 600, color: "#1f1f1f" }}>
          Portal Beasiswa
        </h2>
      </div>
      <Menu
        theme="light"
        mode="horizontal"
        selectedKeys={[pathname]}
        items={menuItems}
        style={{ flex: 1, minWidth: 0, borderBottom: "none" }}
      />
      <div>
        <Button type="primary" shape="round" href="/daftar">
          Daftar Sekarang
        </Button>
      </div>
    </Header>
  );
}
