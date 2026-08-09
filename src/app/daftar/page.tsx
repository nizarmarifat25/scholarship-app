"use client";

import React, { useState } from "react";
import { Form, Input, Select, InputNumber, Upload, Button, message, Card, Typography, Space } from "antd";
import { UploadOutlined, FormOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import axios from "axios";

const { Title } = Typography;
const { Option } = Select;

export default function DaftarBeasiswa() {
  const [form] = Form.useForm();
  const [gpa, setGpa] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [fileList, setFileList] = useState<any[]>([]);
  const router = useRouter();

  const isEligible = gpa >= 3.0;

  const handleGpaChange = (value: number | null) => {
    setGpa(value || 0);
    // Jika gpa < 3, reset pilihan beasiswa dan upload
    if (value && value < 3.0) {
      form.setFieldsValue({ scholarshipType: undefined });
      setFileList([]);
    }
  };

  const onFinish = async (values: any) => {
    if (gpa < 3.0) {
      message.error("IPK Anda di bawah 3.00, tidak dapat mendaftar.");
      return;
    }

    setLoading(true);
    try {
      // Mock document path (dalam kasus nyata, kita akan mengupload file ke server/cloud)
      const mockDocumentPath = fileList.length > 0 ? `/uploads/${fileList[0].name}` : "";

      const payload = {
        ...values,
        documentPath: mockDocumentPath,
      };

      const res = await axios.post("/api/applications", payload);
      
      if (res.data.success) {
        message.success("Pendaftaran berhasil!");
        router.push("/hasil");
      }
    } catch (error: any) {
      message.error(error.response?.data?.message || "Terjadi kesalahan saat mendaftar.");
    } finally {
      setLoading(false);
    }
  };

  const normFile = (e: any) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  const handleUploadChange = ({ fileList: newFileList }: any) => {
    setFileList(newFileList);
  };

  const beforeUpload = (file: File) => {
    const isJpgOrPdf = file.type === "image/jpeg" || file.type === "application/pdf";
    if (!isJpgOrPdf) {
      message.error("Anda hanya dapat mengunggah file JPG atau PDF!");
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error("Ukuran file harus kurang dari 2MB!");
    }
    return isJpgOrPdf && isLt2M ? false : Upload.LIST_IGNORE; // false -> prevent default upload
  };

  return (
    <div className="fade-in" style={{ maxWidth: 800, margin: "0 auto", padding: "40px 0" }}>
      <Card
        style={{ borderRadius: 16, boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
        bordered={false}
      >
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <FormOutlined style={{ fontSize: 48, color: "#1677ff", marginBottom: 16 }} />
          <Title level={2}>Form Registrasi Beasiswa</Title>
          <p style={{ color: "#777" }}>Silakan isi data diri Anda dengan lengkap dan benar.</p>
        </div>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark="optional"
          initialValues={{ semester: 1, gpa: 0 }}
        >
          <Form.Item
            name="name"
            label={<strong>Nama Lengkap</strong>}
            rules={[{ required: true, message: "Nama lengkap wajib diisi" }]}
          >
            <Input size="large" placeholder="Masukkan nama lengkap" />
          </Form.Item>

          <Space size="large" style={{ display: "flex", width: "100%" }}>
            <Form.Item
              name="email"
              label={<strong>Email</strong>}
              style={{ flex: 1 }}
              rules={[
                { required: true, message: "Email wajib diisi" },
                { type: "email", message: "Format email tidak valid" },
              ]}
            >
              <Input size="large" placeholder="contoh@mahasiswa.com" />
            </Form.Item>

            <Form.Item
              name="phone"
              label={<strong>Nomor HP</strong>}
              style={{ flex: 1 }}
              rules={[
                { required: true, message: "Nomor HP wajib diisi" },
                { pattern: /^[0-9]+$/, message: "Nomor HP hanya boleh berisi angka" },
              ]}
            >
              <Input size="large" placeholder="081234567890" />
            </Form.Item>
          </Space>

          <Space size="large" style={{ display: "flex", width: "100%" }}>
            <Form.Item
              name="semester"
              label={<strong>Semester</strong>}
              style={{ flex: 1 }}
              rules={[{ required: true, message: "Pilih semester Anda saat ini" }]}
            >
              <Select size="large">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                  <Option key={s} value={s}>
                    Semester {s}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              name="gpa"
              label={<strong>IPK Terakhir</strong>}
              style={{ flex: 1 }}
              rules={[
                { required: true, message: "IPK wajib diisi" },
                { type: "number", max: 4.0, message: "IPK maksimal 4.00" },
              ]}
            >
              <InputNumber
                size="large"
                style={{ width: "100%" }}
                min={0}
                max={4.0}
                step={0.01}
                placeholder="Contoh: 3.50"
                onChange={handleGpaChange}
              />
            </Form.Item>
          </Space>

          {!isEligible && gpa > 0 && (
            <div style={{ marginBottom: 24, padding: "12px 16px", background: "#fff2f0", border: "1px solid #ffccc7", borderRadius: 8, color: "#cf1322" }}>
              Maaf, IPK Anda ({gpa}) tidak memenuhi syarat minimal 3.00 untuk mendaftar beasiswa.
            </div>
          )}

          <Form.Item
            name="scholarshipType"
            label={<strong>Pilihan Beasiswa</strong>}
            rules={[{ required: isEligible, message: "Pilih jenis beasiswa" }]}
          >
            <Select size="large" disabled={!isEligible} placeholder="Pilih Jenis Beasiswa">
              <Option value="Beasiswa Akademik">Beasiswa Akademik</Option>
              <Option value="Beasiswa Non-Akademik">Beasiswa Non-Akademik</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="document"
            label={<strong>Upload Berkas Syarat (.pdf, .jpg)</strong>}
            valuePropName="fileList"
            getValueFromEvent={normFile}
            rules={[{ required: isEligible, message: "Silakan unggah berkas" }]}
          >
            <Upload
              name="file"
              listType="picture"
              maxCount={1}
              disabled={!isEligible}
              fileList={fileList}
              onChange={handleUploadChange}
              beforeUpload={beforeUpload}
            >
              <Button size="large" icon={<UploadOutlined />} disabled={!isEligible}>
                Pilih File
              </Button>
            </Upload>
          </Form.Item>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 16, marginTop: 32 }}>
            <Button size="large" onClick={() => router.push("/")} disabled={loading}>
              Batal
            </Button>
            <Button
              type="primary"
              size="large"
              htmlType="submit"
              disabled={!isEligible}
              loading={loading}
              style={{ minWidth: 120 }}
            >
              Daftar
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}
