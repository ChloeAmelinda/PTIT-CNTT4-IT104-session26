import React from 'react'
import { Button, Form, Input, Select, Card, message } from 'antd'

const { Option } = Select

export default function Login() {
  const [form] = Form.useForm()

interface LoginFormValues {
    username: string
    password: string
    role: 'admin' | 'user'
}

const onFinish = (values: LoginFormValues) => {
    // Lưu dữ liệu vào localStorage
    localStorage.setItem('user', JSON.stringify(values))
    message.success('Đăng nhập thành công, dữ liệu đã được lưu!')
    console.log(values)
}

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',

      }}
    >
      <Card
        title="Đăng nhập"
        bordered={false}
        style={{
          width: '100%',
          maxWidth: 400,
          boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
          borderRadius: 12,
        }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ role: 'user' }}
        >
          {/* Username */}
          <Form.Item
            label="Tên đăng nhập"
            name="username"
            rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập!' }]}
          >
            <Input placeholder="Nhập tên đăng nhập" />
          </Form.Item>

          {/* Password */}
          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
          >
            <Input.Password placeholder="Nhập mật khẩu" />
          </Form.Item>

          {/* Role */}
          <Form.Item
            label="Quyền"
            name="role"
            rules={[{ required: true, message: 'Vui lòng chọn quyền!' }]}
          >
            <Select>
              <Option value="admin">Admin</Option>
              <Option value="user">User</Option>
            </Select>
          </Form.Item>

          {/* Submit */}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              style={{
                width: '100%',
                height: 40,
                borderRadius: 8,
                fontWeight: 500,
              }}
            >
              Đăng nhập
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}
