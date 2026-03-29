'use client';

import React from 'react';
import { Layout, Menu, Typography } from 'antd';
import {
  HomeOutlined,
  CalculatorOutlined,
  BookOutlined,
  FileSearchOutlined,
} from '@ant-design/icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

const menuItems = [
  { key: '/', icon: <HomeOutlined />, label: <Link href="/">首页</Link> },
  { key: '/calculator', icon: <CalculatorOutlined />, label: <Link href="/calculator">量刑计算器</Link> },
  { key: '/laws', icon: <BookOutlined />, label: <Link href="/laws">法条查阅</Link> },
  { key: '/cases', icon: <FileSearchOutlined />, label: <Link href="/cases">案例参考</Link> },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <Layout className="min-h-screen">
      <Header className="flex items-center px-6" style={{ background: '#001529' }}>
        <Link href="/" className="flex items-center mr-8">
          <Title level={4} style={{ color: '#fff', margin: 0, whiteSpace: 'nowrap' }}>
            ⚖ 刑事量刑查询工具
          </Title>
        </Link>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[pathname]}
          items={menuItems}
          className="flex-1 min-w-0"
        />
      </Header>
      <Content className="flex-1 p-6 max-w-7xl mx-auto w-full">
        {children}
      </Content>
      <Footer className="text-center text-gray-500 text-sm">
        刑事量刑查询工具 - 仅供法律专业人士参考使用，不作为量刑依据
      </Footer>
    </Layout>
  );
}
