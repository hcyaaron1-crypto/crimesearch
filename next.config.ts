import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 优化编译
  reactStrictMode: true,

  // 实验性优化: 优化包导入，按需加载 antd 组件
  experimental: {
    optimizePackageImports: ['antd', '@ant-design/icons'],
  },
};

export default nextConfig;
