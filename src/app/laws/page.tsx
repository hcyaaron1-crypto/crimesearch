'use client';

import React, { useState } from 'react';
import { Card, Input, Typography, Collapse, Tag, Space, Divider, Empty } from 'antd';
import { BookOutlined, SearchOutlined } from '@ant-design/icons';
import { allCrimes, crimeCategories } from '@/data/crimes';
import type { Crime } from '@/lib/types';

const { Title, Paragraph, Text } = Typography;
const { Search } = Input;

export default function LawsPage() {
  const [searchKeyword, setSearchKeyword] = useState('');

  const filteredCategories = searchKeyword
    ? crimeCategories
        .map(({ category, crimes }) => ({
          category,
          crimes: crimes.filter(
            (c) =>
              c.name.includes(searchKeyword) ||
              c.lawSource.includes(searchKeyword) ||
              c.description.includes(searchKeyword)
          ),
        }))
        .filter(({ crimes }) => crimes.length > 0)
    : crimeCategories;

  return (
    <div>
      <Title level={3}>
        <BookOutlined className="mr-2" />
        法条查阅
      </Title>
      <Paragraph type="secondary">
        查阅刑法条文及量刑规定，支持按罪名、条文号搜索
      </Paragraph>

      <Search
        placeholder="搜索罪名、法条（如：盗窃罪、第264条）"
        allowClear
        size="large"
        className="mb-6 max-w-xl"
        onSearch={setSearchKeyword}
        onChange={(e) => setSearchKeyword(e.target.value)}
      />

      {filteredCategories.length === 0 ? (
        <Empty description="未找到匹配的法条" />
      ) : (
        filteredCategories.map(({ category, crimes }) => (
          <Card key={category} title={category} className="mb-4">
            <Collapse
              items={crimes.map((crime) => ({
                key: crime.id,
                label: (
                  <Space>
                    <Text strong>{crime.name}</Text>
                    <Tag color="blue">{crime.lawSource}</Tag>
                  </Space>
                ),
                children: <LawDetail crime={crime} />,
              }))}
            />
          </Card>
        ))
      )}
    </div>
  );
}

function LawDetail({ crime }: { crime: Crime }) {
  return (
    <div>
      <Title level={5}>法条原文</Title>
      <Paragraph className="bg-gray-50 p-4 rounded text-sm">
        {crime.description}
      </Paragraph>

      <Divider />

      <Title level={5}>量刑档次</Title>
      <div className="space-y-2">
        {crime.sentencingTiers.map((tier) => (
          <div key={tier.level} className="flex items-start gap-2">
            <Tag color="blue">第{tier.level}档</Tag>
            <div>
              <div className="font-medium">{tier.range}</div>
              <div className="text-sm text-gray-500">适用条件：{tier.condition}</div>
            </div>
          </div>
        ))}
      </div>

      <Divider />

      <Title level={5}>量刑起点规则</Title>
      <div className="space-y-2">
        {crime.basePointRules.map((rule, i) => (
          <div key={i} className="text-sm bg-blue-50 p-3 rounded">
            <div>{rule.description}</div>
            {rule.unit && (
              <div className="text-gray-500 mt-1">增加规则：{rule.unit}</div>
            )}
          </div>
        ))}
      </div>

      {crime.specialRules && crime.specialRules.length > 0 && (
        <>
          <Divider />
          <Title level={5}>特别规定</Title>
          <ul className="list-disc list-inside text-sm text-gray-600">
            {crime.specialRules.map((rule, i) => (
              <li key={i} className="mb-1">{rule}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
