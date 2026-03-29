import { Crime } from '@/lib/types';

export const contractFraud: Crime = {
  id: 'contract-fraud',
  name: '合同诈骗罪',
  lawSource: '刑法第224条',
  category: '破坏社会主义市场经济秩序罪',
  description: '以非法占有为目的，在签订、履行合同过程中，骗取对方当事人财物，数额较大的，处三年以下有期徒刑或者拘役，并处或者单处罚金；数额巨大或者有其他严重情节的，处三年以上十年以下有期徒刑，并处罚金；数额特别巨大或者有其他特别严重情节的，处十年以上有期徒刑或者无期徒刑，并处罚金或者没收财产。',
  sentencingTiers: [
    { level: 1, range: '三年以下有期徒刑或者拘役', condition: '数额较大（2万元以上不满20万元）', minMonths: 1, maxMonths: 36 },
    { level: 2, range: '三年以上十年以下有期徒刑', condition: '数额巨大（20万元以上不满200万元）或有其他严重情节', minMonths: 36, maxMonths: 120 },
    { level: 3, range: '十年以上有期徒刑或者无期徒刑', condition: '数额特别巨大（200万元以上）或有其他特别严重情节', minMonths: 120, maxMonths: -1 },
  ],
  basePointRules: [
    { tierId: 1, description: '合同诈骗数额2万元以上的，量刑起点为有期徒刑六个月至一年', startMonths: 6, increasePerUnit: 1, unit: '每增加3500元增加一个月刑期' },
    { tierId: 2, description: '合同诈骗数额20万元以上的，量刑起点为有期徒刑三年至四年', startMonths: 36, increasePerUnit: 1, unit: '每增加5万元增加一个月刑期' },
    { tierId: 3, description: '合同诈骗数额200万元以上的，量刑起点为有期徒刑十年至十一年', startMonths: 120, increasePerUnit: 1, unit: '每增加20万元增加一个月刑期' },
  ],
  inputFields: [
    { key: 'amount', label: '诈骗金额', type: 'number', unit: '元', required: true, placeholder: '请输入合同诈骗金额' },
    { key: 'fraudMethod', label: '诈骗方式', type: 'select', options: [
      { label: '以虚构单位或冒用他人名义签订合同', value: 'fake_identity' },
      { label: '以伪造、变造票据等虚假产权证明担保', value: 'fake_guarantee' },
      { label: '没有实际履行能力，以先履行小额合同诱骗', value: 'lure' },
      { label: '收受对方给付的货物、货款、预付款后逃匿', value: 'flee' },
      { label: '其他方式', value: 'other' },
    ]},
  ],
};
