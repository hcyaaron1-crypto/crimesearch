'use client';

import React, { useState, useMemo, useCallback, Suspense } from 'react';
import {
  Card, Steps, Select, InputNumber, Form, Button, Checkbox, Tag,
  Typography, Divider, Alert, Row, Col, Descriptions, Timeline, Space, message,
} from 'antd';
import {
  CalculatorOutlined, CheckCircleOutlined, ArrowLeftOutlined,
  EnvironmentOutlined,
} from '@ant-design/icons';
import { useSearchParams } from 'next/navigation';
import { allCrimes, getCrimeById } from '@/data/crimes';
import { statutoryCircumstances, discretionaryCircumstances } from '@/data/circumstances';
import { allProvinces } from '@/data/provincial-rules';
import { calculateSentencing, validateInputs } from '@/lib/sentencing-engine';
import { monthsToDescription } from '@/lib/types';
import type { SentencingResult } from '@/lib/types';

const { Title, Text } = Typography;

const effectColorMap: Record<string, string> = {
  '免除': 'green',
  '减轻': 'cyan',
  '从轻': 'blue',
  '从重': 'orange',
  '加重': 'red',
};

function CalculatorContent() {
  const searchParams = useSearchParams();
  const initialCrimeId = searchParams.get('crime') || '';

  const [currentStep, setCurrentStep] = useState(initialCrimeId ? 1 : 0);
  const [selectedCrimeId, setSelectedCrimeId] = useState(initialCrimeId);
  const [crimeDetails, setCrimeDetails] = useState<Record<string, number | string>>({});
  const [selectedCircumstances, setSelectedCircumstances] = useState<string[]>([]);
  const [selectedProvince, setSelectedProvince] = useState<string>('');
  const [result, setResult] = useState<SentencingResult | null>(null);
  const [messageApi, contextHolder] = message.useMessage();

  const selectedCrime = useMemo(() => getCrimeById(selectedCrimeId), [selectedCrimeId]);

  const crimeOptions = useMemo(() =>
    allCrimes.map((c) => ({ value: c.id, label: `${c.name}（${c.lawSource}）` })),
    []
  );

  const handleCrimeSelect = useCallback((crimeId: string) => {
    setSelectedCrimeId(crimeId);
    setCrimeDetails({});
    setSelectedCircumstances([]);
    setResult(null);
    setCurrentStep(1);
  }, []);

  const handleDetailsSubmit = useCallback(() => {
    if (!selectedCrime) return;
    const { valid, errors } = validateInputs(selectedCrime, crimeDetails);
    if (!valid) {
      messageApi.error(errors[0]);
      return;
    }
    setCurrentStep(2);
  }, [selectedCrime, crimeDetails, messageApi]);

  const handleCircumstancesSubmit = useCallback(() => {
    if (!selectedCrime) return;
    try {
      const calcResult = calculateSentencing(
        selectedCrime, crimeDetails, selectedCircumstances, selectedProvince || undefined
      );
      setResult(calcResult);
      setCurrentStep(3);
    } catch (err) {
      messageApi.error('计算出错，请检查输入数据');
      console.error('Sentencing calculation error:', err);
    }
  }, [selectedCrime, crimeDetails, selectedCircumstances, selectedProvince, messageApi]);

  const handleReset = useCallback(() => {
    setSelectedCrimeId('');
    setCrimeDetails({});
    setSelectedCircumstances([]);
    setSelectedProvince('');
    setResult(null);
    setCurrentStep(0);
  }, []);

  // 统一管理情节选中（法定和酌定共享状态）
  const handleCircumstanceChange = useCallback((id: string, checked: boolean) => {
    setSelectedCircumstances(prev =>
      checked ? [...prev, id] : prev.filter(c => c !== id)
    );
  }, []);

  return (
    <div>
      {contextHolder}
      <Title level={3}>
        <CalculatorOutlined className="mr-2" />
        量刑计算器
      </Title>

      <Steps
        current={currentStep}
        className="mb-8"
        items={[
          { title: '选择罪名' },
          { title: '犯罪事实' },
          { title: '量刑情节' },
          { title: '计算结果' },
        ]}
      />

      {/* Step 0: 选择罪名 */}
      {currentStep === 0 && (
        <Card title="请选择罪名">
          <Select
            showSearch
            size="large"
            placeholder="搜索或选择罪名"
            optionFilterProp="label"
            className="w-full mb-4"
            onChange={handleCrimeSelect}
            value={selectedCrimeId || undefined}
            options={crimeOptions}
          />
          <div className="mt-4">
            <Text type="secondary">常用罪名：</Text>
            <div className="mt-2">
              <Space size={[8, 8]} wrap>
                {allCrimes.slice(0, 10).map((crime) => (
                  <Tag
                    key={crime.id}
                    color="blue"
                    className="cursor-pointer"
                    onClick={() => handleCrimeSelect(crime.id)}
                  >
                    {crime.name}
                  </Tag>
                ))}
              </Space>
            </div>
          </div>
        </Card>
      )}

      {/* Step 1: 输入犯罪事实 */}
      {currentStep === 1 && selectedCrime && (
        <Card title={`${selectedCrime.name} - 犯罪事实`}>
          <Alert
            message={`法律依据：${selectedCrime.lawSource}`}
            description={selectedCrime.description}
            type="info"
            showIcon
            className="mb-6"
          />

          <Form layout="vertical">
            {/* 省份选择 */}
            <Form.Item label={<><EnvironmentOutlined className="mr-1" />选择地区（影响数额标准）</>}>
              <Select
                size="large"
                placeholder="请选择省份（可选，默认使用全国标准）"
                allowClear
                value={selectedProvince || undefined}
                onChange={(val) => setSelectedProvince(val || '')}
                options={allProvinces.map(p => ({ value: p, label: p }))}
              />
            </Form.Item>

            <Divider />

            {selectedCrime.inputFields.map((field) => (
              <Form.Item
                key={field.key}
                label={field.label}
                required={field.required}
                validateStatus={
                  field.required && crimeDetails[field.key] === undefined ? undefined : undefined
                }
              >
                {field.type === 'number' || field.type === 'text' ? (
                  <InputNumber
                    className="w-full"
                    size="large"
                    placeholder={field.placeholder}
                    addonAfter={field.unit}
                    min={0}
                    value={crimeDetails[field.key] as number}
                    onChange={(val) =>
                      setCrimeDetails((prev) => ({ ...prev, [field.key]: val ?? 0 }))
                    }
                  />
                ) : (
                  <Select
                    size="large"
                    placeholder={`请选择${field.label}`}
                    value={crimeDetails[field.key] as string || undefined}
                    onChange={(val) =>
                      setCrimeDetails((prev) => ({ ...prev, [field.key]: val }))
                    }
                    options={field.options?.map((opt) => ({
                      value: opt.value,
                      label: opt.label,
                    }))}
                  />
                )}
              </Form.Item>
            ))}

            <div className="flex gap-4">
              <Button onClick={() => setCurrentStep(0)}>
                <ArrowLeftOutlined /> 上一步
              </Button>
              <Button type="primary" size="large" onClick={handleDetailsSubmit}>
                下一步：选择量刑情节
              </Button>
            </div>
          </Form>

          {selectedCrime.specialRules && selectedCrime.specialRules.length > 0 && (
            <div className="mt-6">
              <Divider />
              <Title level={5}>特别规定</Title>
              <ul className="list-disc list-inside text-gray-600 text-sm">
                {selectedCrime.specialRules.map((rule, i) => (
                  <li key={i} className="mb-1">{rule}</li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      )}

      {/* Step 2: 选择量刑情节 */}
      {currentStep === 2 && selectedCrime && (
        <Card title={`${selectedCrime.name} - 量刑情节`}>
          <Alert
            message="请根据案件实际情况选择适用的量刑情节"
            description="法定情节和酌定情节将按照量刑指导意见的规定调节基准刑"
            type="info"
            showIcon
            className="mb-6"
          />

          <Title level={5}>法定量刑情节</Title>
          <div className="mb-6">
            <Row gutter={[16, 8]}>
              {statutoryCircumstances.map((c) => (
                <Col key={c.id} xs={24} sm={12}>
                  <Checkbox
                    checked={selectedCircumstances.includes(c.id)}
                    onChange={(e) => handleCircumstanceChange(c.id, e.target.checked)}
                    className="w-full"
                  >
                    <span>
                      {c.name}
                      <Tag color={effectColorMap[c.effect] || 'default'} className="ml-2">
                        {c.effect}
                      </Tag>
                    </span>
                    <div className="text-xs text-gray-400 ml-6">
                      {c.legalBasis} | 调节幅度 {(c.adjustmentRange[0] * 100).toFixed(0)}%-{(c.adjustmentRange[1] * 100).toFixed(0)}%
                    </div>
                  </Checkbox>
                </Col>
              ))}
            </Row>
          </div>

          <Divider />

          <Title level={5}>酌定量刑情节</Title>
          <div className="mb-6">
            <Row gutter={[16, 8]}>
              {discretionaryCircumstances.map((c) => (
                <Col key={c.id} xs={24} sm={12}>
                  <Checkbox
                    checked={selectedCircumstances.includes(c.id)}
                    onChange={(e) => handleCircumstanceChange(c.id, e.target.checked)}
                    className="w-full"
                  >
                    <span>
                      {c.name}
                      <Tag color={effectColorMap[c.effect] || 'default'} className="ml-2">
                        {c.effect}
                      </Tag>
                    </span>
                    <div className="text-xs text-gray-400 ml-6">
                      {c.description}
                    </div>
                  </Checkbox>
                </Col>
              ))}
            </Row>
          </div>

          <div className="flex gap-4">
            <Button onClick={() => setCurrentStep(1)}>
              <ArrowLeftOutlined /> 上一步
            </Button>
            <Button
              type="primary"
              size="large"
              icon={<CalculatorOutlined />}
              onClick={handleCircumstancesSubmit}
            >
              计算量刑结果
            </Button>
          </div>
        </Card>
      )}

      {/* Step 3: 计算结果 */}
      {currentStep === 3 && result && (
        <div>
          <Card
            title={
              <span>
                <CheckCircleOutlined className="text-green-500 mr-2" />
                量刑计算结果 - {result.crime.name}
              </span>
            }
            className="mb-6"
          >
            <Row gutter={[24, 16]} className="mb-6">
              <Col xs={24} sm={8}>
                <Card size="small" className="text-center bg-blue-50">
                  <div className="text-sm text-gray-500">量刑起点</div>
                  <div className="text-xl font-bold text-blue-600">
                    {monthsToDescription(result.basePoint)}
                  </div>
                </Card>
              </Col>
              <Col xs={24} sm={8}>
                <Card size="small" className="text-center bg-orange-50">
                  <div className="text-sm text-gray-500">基准刑</div>
                  <div className="text-xl font-bold text-orange-600">
                    {monthsToDescription(result.baseSentence)}
                  </div>
                </Card>
              </Col>
              <Col xs={24} sm={8}>
                <Card size="small" className="text-center bg-green-50">
                  <div className="text-sm text-gray-500">建议刑期</div>
                  <div className="text-2xl font-bold text-green-600">
                    {monthsToDescription(result.suggestedSentence)}
                  </div>
                </Card>
              </Col>
            </Row>

            <Alert
              message={`建议量刑范围：${monthsToDescription(result.finalRange.min)} 至 ${monthsToDescription(result.finalRange.max)}`}
              type="success"
              showIcon
              className="mb-6"
            />

            <Descriptions bordered column={1} size="small">
              <Descriptions.Item label="罪名">{result.crime.name}</Descriptions.Item>
              <Descriptions.Item label="法律依据">{result.crime.lawSource}</Descriptions.Item>
              {selectedProvince && (
                <Descriptions.Item label="适用地区">{selectedProvince}</Descriptions.Item>
              )}
              <Descriptions.Item label="适用档次">
                {result.selectedTier.condition} — {result.selectedTier.range}
              </Descriptions.Item>
              <Descriptions.Item label="适用情节">
                {result.adjustments.length > 0 ? (
                  <Space wrap>
                    {result.adjustments.map((adj) => (
                      <Tag
                        key={adj.circumstance.id}
                        color={adj.adjustmentMonths < 0 ? 'blue' : 'orange'}
                      >
                        {adj.circumstance.name}（{adj.adjustmentMonths > 0 ? '+' : ''}{adj.adjustmentMonths}个月）
                      </Tag>
                    ))}
                  </Space>
                ) : '无'}
              </Descriptions.Item>
            </Descriptions>
          </Card>

          <Card title="量刑计算过程" className="mb-6">
            <Timeline
              items={result.explanation.map((text, index) => ({
                color: index === result.explanation.length - 1 ? 'green' : 'blue',
                children: <div className="text-sm">{text}</div>,
              }))}
            />
          </Card>

          <Alert
            message="免责声明"
            description="本计算结果仅供法律专业人士参考，不作为正式量刑依据。实际量刑需结合案件全部事实、证据及法律规定，由人民法院依法判决。"
            type="warning"
            showIcon
            className="mb-6"
          />

          <div className="flex gap-4">
            <Button onClick={() => setCurrentStep(2)}>
              <ArrowLeftOutlined /> 返回修改情节
            </Button>
            <Button type="primary" onClick={handleReset}>
              重新计算
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CalculatorPage() {
  return (
    <Suspense fallback={<Card loading />}>
      <CalculatorContent />
    </Suspense>
  );
}
