import { Crime } from '@/lib/types';

export const illegalBusiness: Crime = {
  id: 'illegal-business',
  name: '非法经营罪',
  lawSource: '刑法第225条',
  category: '破坏社会主义市场经济秩序罪',
  description: '违反国家规定，有非法经营行为，扰乱市场秩序，情节严重的，处五年以下有期徒刑或者拘役，并处或者单处违法所得一倍以上五倍以下罚金；情节特别严重的，处五年以上有期徒刑，并处违法所得一倍以上五倍以下罚金或者没收财产。',
  sentencingTiers: [
    { level: 1, range: '五年以下有期徒刑或者拘役', condition: '情节严重', minMonths: 1, maxMonths: 60 },
    { level: 2, range: '五年以上有期徒刑', condition: '情节特别严重', minMonths: 60, maxMonths: 180 },
  ],
  basePointRules: [
    { tierId: 1, description: '情节严重的，量刑起点为有期徒刑一年至二年', startMonths: 12 },
    { tierId: 2, description: '情节特别严重的，量刑起点为有期徒刑五年至六年', startMonths: 60 },
  ],
  inputFields: [
    { key: 'illegalIncome', label: '违法所得', type: 'number', unit: '元', required: true, placeholder: '请输入违法所得金额' },
    { key: 'businessAmount', label: '经营数额', type: 'number', unit: '元', placeholder: '请输入经营数额' },
    { key: 'businessType', label: '经营类型', type: 'select', options: [
      { label: '未经许可经营专营专卖物品', value: 'monopoly' },
      { label: '买卖许可证、批文等', value: 'license' },
      { label: '非法经营证券、期货、保险', value: 'finance' },
      { label: '其他严重扰乱市场秩序的行为', value: 'other' },
    ]},
  ],
};
