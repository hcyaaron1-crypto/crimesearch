import { Crime } from '@/lib/types';

export const misappropriation: Crime = {
  id: 'misappropriation',
  name: '挪用公款罪',
  lawSource: '刑法第384条',
  category: '贪污贿赂罪',
  description: '国家工作人员利用职务上的便利，挪用公款归个人使用，进行非法活动的，或者挪用公款数额较大、进行营利活动的，或者挪用公款数额较大、超过三个月未还的，是挪用公款罪。',
  sentencingTiers: [
    { level: 1, range: '五年以下有期徒刑或者拘役', condition: '一般情节', minMonths: 1, maxMonths: 60 },
    { level: 2, range: '五年以上有期徒刑', condition: '情节严重', minMonths: 60, maxMonths: 180 },
  ],
  basePointRules: [
    { tierId: 1, description: '挪用公款归个人使用进行非法活动5万元以上的，量刑起点为有期徒刑一年', startMonths: 12, increasePerUnit: 1, unit: '每增加5万元增加一个月刑期' },
    { tierId: 2, description: '情节严重的，量刑起点为有期徒刑五年至六年', startMonths: 60 },
  ],
  inputFields: [
    { key: 'amount', label: '挪用金额', type: 'number', unit: '元', required: true, placeholder: '请输入挪用公款金额' },
    { key: 'purpose', label: '挪用用途', type: 'select', required: true, options: [
      { label: '非法活动', value: 'illegal' },
      { label: '营利活动', value: 'profit' },
      { label: '其他用途（超过三个月未还）', value: 'other' },
    ]},
    { key: 'returned', label: '是否归还', type: 'select', options: [
      { label: '已归还', value: 'yes' },
      { label: '未归还', value: 'no' },
    ]},
  ],
  specialRules: [
    '挪用公款进行非法活动的数额标准为5万元，营利活动为10万元，其他用途为10万元（超过三个月）',
    '挪用公款归个人使用，在案发前全部归还的，可以从轻处罚或减轻处罚',
  ],
};
