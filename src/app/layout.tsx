import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sistem Pendaftaran Beasiswa",
  description: "Portal pendaftaran beasiswa mahasiswa berprestasi",
};

import Navbar from "@/components/Navbar";
import { Layout } from "antd";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={inter.className} style={{ margin: 0, padding: 0, backgroundColor: "#f0f2f5" }}>
        <AntdRegistry>
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: "#1677ff",
                borderRadius: 8,
                fontFamily: inter.style.fontFamily,
              },
            }}
          >
            <Layout style={{ minHeight: "100vh" }}>
              <Navbar />
              <Layout.Content style={{ padding: "24px 48px" }}>
                {children}
              </Layout.Content>
            </Layout>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
