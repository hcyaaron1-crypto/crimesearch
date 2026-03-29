'use client';

import React, { useState } from 'react';
import { Card, Select, Typography, Tag, Space, Table, Empty, Row, Col } from 'antd';
import { FileSearchOutlined } from '@ant-design/icons';
import { allCrimes } from '@/data/crimes';
import type { CaseReference } from '@/lib/types';

const { Title, Paragraph, Text } = Typography;

// 示例案例数据
const sampleCases: CaseReference[] = [
  {
    id: '1',
    caseNumber: '（2023）京0105刑初1234号',
    crimeName: '盗窃罪',
    defendant: '张某某',
    circumstances: ['自首', '退赃退赔', '初犯'],
    sentence: '有期徒刑一年六个月，并处罚金人民币五千元',
    court: '北京市朝阳区人民法院',
    year: 2023,
    province: '北京',
    summary: '被告人张某某于2023年3月至5月期间，多次在商场盗窃商品，累计价值人民币12000元。案发后被告人主动投案自首，并全额退赃。',
  },
  {
    id: '2',
    caseNumber: '（2023）沪0115刑初5678号',
    crimeName: '诈骗罪',
    defendant: '李某某',
    circumstances: ['认罪认罚', '退赔被害人损失'],
    sentence: '有期徒刑三年，缓刑四年，并处罚金人民币二万元',
    court: '上海市浦东新区人民法院',
    year: 2023,
    province: '上海',
    summary: '被告人李某某通过虚构投资项目，骗取被害人王某人民币8万元。被告人到案后如实供述犯罪事实，自愿认罪认罚，并退赔全部损失取得被害人谅解。',
  },
  {
    id: '3',
    caseNumber: '（2023）粤0106刑初9012号',
    crimeName: '故意伤害罪',
    defendant: '王某某',
    circumstances: ['被害人有过错', '赔偿被害人损失', '取得被害人谅解'],
    sentence: '有期徒刑一年，缓刑一年六个月',
    court: '广州市天河区人民法院',
    year: 2023,
    province: '广东',
    summary: '被告人王某某因邻里纠纷与被害人发生冲突，致被害人轻伤一级。被害人对纠纷的引发有一定过错，被告人积极赔偿并取得谅解。',
  },
  {
    id: '4',
    caseNumber: '（2023）川0107刑初3456号',
    crimeName: '危险驾驶罪',
    defendant: '赵某某',
    circumstances: ['坦白', '认罪认罚'],
    sentence: '拘役二个月，并处罚金人民币三千元',
    court: '成都市武侯区人民法院',
    year: 2023,
    province: '四川',
    summary: '被告人赵某某醉酒后驾驶小型轿车在道路上行驶，被交警查获。经检测血液酒精含量为120mg/100ml。被告人到案后如实供述，自愿认罪认罚。',
  },
  {
    id: '5',
    caseNumber: '（2023）京0102刑初7890号',
    crimeName: '受贿罪',
    defendant: '钱某某',
    circumstances: ['自首', '退赃退赔', '认罪认罚'],
    sentence: '有期徒刑三年，缓刑五年，并处罚金人民币二十万元',
    court: '北京市西城区人民法院',
    year: 2023,
    province: '北京',
    summary: '被告人钱某某在担任某国有企业部门经理期间，利用职务便利，收受他人财物共计人民币35万元。案发后主动投案，全额退缴赃款，自愿认罪认罚。',
  },
  {
    id: '6',
    caseNumber: '（2023）浙0102刑初2345号',
    crimeName: '交通肇事罪',
    defendant: '孙某某',
    circumstances: ['坦白', '赔偿被害人损失', '取得被害人谅解'],
    sentence: '有期徒刑一年，缓刑二年',
    court: '杭州市上城区人民法院',
    year: 2023,
    province: '浙江',
    summary: '被告人孙某某驾驶车辆违反交通信号灯通行，与被害人驾驶的电动车发生碰撞，致被害人重伤。被告人负事故全部责任，积极赔偿被害人并取得谅解。',
  },
];

export default function CasesPage() {
  const [selectedCrime, setSelectedCrime] = useState<string>('');
  const [selectedProvince, setSelectedProvince] = useState<string>('');

  const filteredCases = sampleCases.filter((c) => {
    if (selectedCrime && c.crimeName !== selectedCrime) return false;
    if (selectedProvince && c.province !== selectedProvince) return false;
    return true;
  });

  const provinces = [...new Set(sampleCases.map((c) => c.province))];
  const crimeNames = [...new Set(sampleCases.map((c) => c.crimeName))];

  const columns = [
    {
      title: '案号',
      dataIndex: 'caseNumber',
      key: 'caseNumber',
      width: 220,
    },
    {
      title: '罪名',
      dataIndex: 'crimeName',
      key: 'crimeName',
      width: 100,
      render: (text: string) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: '被告人',
      dataIndex: 'defendant',
      key: 'defendant',
      width: 80,
    },
    {
      title: '量刑情节',
      dataIndex: 'circumstances',
      key: 'circumstances',
      render: (items: string[]) => (
        <Space size={[4, 4]} wrap>
          {items.map((item) => (
            <Tag key={item} color="cyan" className="text-xs">{item}</Tag>
          ))}
        </Space>
      ),
    },
    {
      title: '判决结果',
      dataIndex: 'sentence',
      key: 'sentence',
      width: 280,
      render: (text: string) => <Text strong>{text}</Text>,
    },
    {
      title: '审理法院',
      dataIndex: 'court',
      key: 'court',
      width: 200,
    },
  ];

  return (
    <div>
      <Title level={3}>
        <FileSearchOutlined className="mr-2" />
        案例参考
      </Title>
      <Paragraph type="secondary">
        参考真实判例，了解类似案件的量刑结果
      </Paragraph>

      <Card className="mb-6">
        <Row gutter={16}>
          <Col xs={24} sm={8}>
            <Select
              placeholder="按罪名筛选"
              allowClear
              className="w-full"
              onChange={(val) => setSelectedCrime(val || '')}
            >
              {crimeNames.map((name) => (
                <Select.Option key={name} value={name}>{name}</Select.Option>
              ))}
            </Select>
          </Col>
          <Col xs={24} sm={8}>
            <Select
              placeholder="按地区筛选"
              allowClear
              className="w-full"
              onChange={(val) => setSelectedProvince(val || '')}
            >
              {provinces.map((p) => (
                <Select.Option key={p} value={p}>{p}</Select.Option>
              ))}
            </Select>
          </Col>
          <Col xs={24} sm={8}>
            <Text type="secondary" className="leading-8">
              共 {filteredCases.length} 个案例
            </Text>
          </Col>
        </Row>
      </Card>

      <Card>
        <Table
          dataSource={filteredCases}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          expandable={{
            expandedRowRender: (record) => (
              <div className="p-4 bg-gray-50 rounded">
                <Title level={5}>案件摘要</Title>
                <Paragraph>{record.summary}</Paragraph>
              </div>
            ),
          }}
          scroll={{ x: 1000 }}
        />
      </Card>
    </div>
  );
}
