'use client';

import React, { useState } from 'react';
import { Card, Input, Tag, Typography, Row, Col, Badge, Space } from 'antd';
import { SearchOutlined, CalculatorOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { allCrimes, crimeCategories, searchCrimes } from '@/data/crimes';
import { allCircumstances } from '@/data/circumstances';
import type { Crime } from '@/lib/types';

const { Title, Paragraph, Text } = Typography;
const { Search } = Input;

const hotCrimes = ['theft', 'fraud', 'intentional-injury', 'dangerous-driving', 'traffic-accident', 'bribery', 'drug-trafficking', 'robbery'];

const categoryColors: Record<string, string> = {
  '危害公共安全罪': 'red',
  '破坏社会主义市场经济秩序罪': 'orange',
  '侵犯公民人身权利、民主权利罪': 'volcano',
  '侵犯财产罪': 'gold',
  '妨害社会管理秩序罪': 'purple',
  '贪污贿赂罪': 'blue',
};

export default function HomePage() {
  const [searchResult, setSearchResult] = useState<Crime[]>(allCrimes);
  const [searchKeyword, setSearchKeyword] = useState('');

  const handleSearch = (value: string) => {
    setSearchKeyword(value);
    setSearchResult(searchCrimes(value));
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="text-center mb-8 pt-4">
        <Title level={2}>刑事量刑查询工具</Title>
        <Paragraph className="text-lg text-gray-500">
          基于《中华人民共和国刑法》及最高人民法院《量刑指导意见》
        </Paragraph>
        <div className="max-w-xl mx-auto mt-6">
          <Search
            placeholder="搜索罪名、法条（如：盗窃罪、第264条）"
            allowClear
            enterButton={<><SearchOutlined /> 搜索</>}
            size="large"
            onSearch={handleSearch}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Hot Crimes */}
      <Card className="mb-6" title="常见罪名快捷入口">
        <Space size={[8, 8]} wrap>
          {hotCrimes.map((id) => {
            const crime = allCrimes.find((c) => c.id === id);
            if (!crime) return null;
            return (
              <Link key={id} href={`/calculator?crime=${id}`}>
                <Tag
                  color={categoryColors[crime.category] || 'blue'}
                  className="text-sm px-3 py-1 cursor-pointer hover:opacity-80"
                >
                  <CalculatorOutlined className="mr-1" />
                  {crime.name}
                </Tag>
              </Link>
            );
          })}
        </Space>
      </Card>

      {/* Crime Categories */}
      {searchKeyword ? (
        <Card title={`搜索结果（${searchResult.length}个罪名）`}>
          <Row gutter={[16, 16]}>
            {searchResult.map((crime) => (
              <Col key={crime.id} xs={24} sm={12} md={8} lg={6}>
                <CrimeCard crime={crime} />
              </Col>
            ))}
          </Row>
          {searchResult.length === 0 && (
            <div className="text-center py-8 text-gray-400">
              未找到匹配的罪名，请尝试其他关键词
            </div>
          )}
        </Card>
      ) : (
        <div className="space-y-6">
          {crimeCategories.map(({ category, crimes }) => (
            <Card
              key={category}
              title={
                <span>
                  <Badge color={categoryColors[category] || 'blue'} />
                  <span className="ml-2">{category}</span>
                  <Text type="secondary" className="ml-2 text-sm font-normal">
                    （{crimes.length}个罪名）
                  </Text>
                </span>
              }
            >
              <Row gutter={[16, 16]}>
                {crimes.map((crime) => (
                  <Col key={crime.id} xs={24} sm={12} md={8} lg={6}>
                    <CrimeCard crime={crime} />
                  </Col>
                ))}
              </Row>
            </Card>
          ))}
        </div>
      )}

      {/* Stats */}
      <div className="mt-8 text-center">
        <Row gutter={24} justify="center">
          <Col>
            <Card size="small" className="text-center" style={{ minWidth: 140 }}>
              <div className="text-2xl font-bold text-blue-600">{allCrimes.length}</div>
              <div className="text-gray-500 text-sm">已录入罪名</div>
            </Card>
          </Col>
          <Col>
            <Card size="small" className="text-center" style={{ minWidth: 140 }}>
              <div className="text-2xl font-bold text-green-600">{crimeCategories.length}</div>
              <div className="text-gray-500 text-sm">罪名分类</div>
            </Card>
          </Col>
          <Col>
            <Card size="small" className="text-center" style={{ minWidth: 140 }}>
              <div className="text-2xl font-bold text-orange-600">{allCircumstances.length}</div>
              <div className="text-gray-500 text-sm">量刑情节</div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}

function CrimeCard({ crime }: { crime: Crime }) {
  return (
    <Link href={`/calculator?crime=${crime.id}`}>
      <Card
        size="small"
        hoverable
        className="h-full"
      >
        <div className="font-medium text-base mb-1">{crime.name}</div>
        <div className="text-xs text-gray-400 mb-2">{crime.lawSource}</div>
        <div className="text-xs text-gray-500 line-clamp-2">
          {crime.sentencingTiers.map((t) => t.range).join('；')}
        </div>
      </Card>
    </Link>
  );
}
