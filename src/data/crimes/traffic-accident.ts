import { Crime } from '@/lib/types';

export const trafficAccident: Crime = {
  id: 'traffic-accident',
  name: '交通肇事罪',
  lawSource: '刑法第133条',
  category: '危害公共安全罪',
  description: '违反交通运输管理法规，因而发生重大事故，致人重伤、死亡或者使公私财产遭受重大损失的，处三年以下有期徒刑或者拘役；交通运输肇事后逃逸或者有其他特别恶劣情节的，处三年以上七年以下有期徒刑；因逃逸致人死亡的，处七年以上有期徒刑。',
  sentencingTiers: [
    { level: 1, range: '三年以下有期徒刑或者拘役', condition: '一般交通肇事', minMonths: 1, maxMonths: 36 },
    { level: 2, range: '三年以上七年以下有期徒刑', condition: '逃逸或有其他特别恶劣情节', minMonths: 36, maxMonths: 84 },
    { level: 3, range: '七年以上有期徒刑（最高十五年）', condition: '因逃逸致人死亡', minMonths: 84, maxMonths: 180 },
  ],
  basePointRules: [
    { tierId: 1, description: '致一人死亡的，量刑起点为有期徒刑一年至二年', startMonths: 12 },
    { tierId: 2, description: '逃逸的，量刑起点为有期徒刑三年至四年', startMonths: 36 },
    { tierId: 3, description: '因逃逸致人死亡的，量刑起点为有期徒刑七年至八年', startMonths: 84 },
  ],
  inputFields: [
    { key: 'deathCount', label: '死亡人数', type: 'number', required: true, placeholder: '请输入死亡人数' },
    { key: 'seriousInjuryCount', label: '重伤人数', type: 'number', placeholder: '请输入重伤人数' },
    { key: 'propertyLoss', label: '财产损失', type: 'number', unit: '元', placeholder: '请输入财产损失金额' },
    { key: 'escaped', label: '是否逃逸', type: 'select', required: true, options: [
      { label: '未逃逸', value: 'no' },
      { label: '逃逸', value: 'yes' },
      { label: '逃逸致人死亡', value: 'death' },
    ]},
    { key: 'drunk', label: '是否醉酒', type: 'select', options: [
      { label: '否', value: 'no' },
      { label: '是', value: 'yes' },
    ]},
    { key: 'responsibility', label: '事故责任', type: 'select', required: true, options: [
      { label: '全部责任', value: 'full' },
      { label: '主要责任', value: 'major' },
      { label: '同等责任', value: 'equal' },
    ]},
  ],
  specialRules: [
    '醉酒驾驶且构成交通肇事罪的，从重处罚',
    '无能力赔偿数额在30万元以上的，属于"重大损失"',
  ],
};
