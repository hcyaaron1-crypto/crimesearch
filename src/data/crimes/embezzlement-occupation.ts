import { Crime } from '@/lib/types';

export const embezzlementOccupation: Crime = {
  id: 'embezzlement-occupation',
  name: '职务侵占罪',
  lawSource: '刑法第271条',
  category: '侵犯财产罪',
  description: '公司、企业或者其他单位的工作人员，利用职务上的便利，将本单位财物非法占为己有，数额较大的，处三年以下有期徒刑或者拘役，并处罚金；数额巨大的，处三年以上十年以下有期徒刑，并处罚金；数额特别巨大的，处十年以上有期徒刑或者无期徒刑，并处罚金。',
  sentencingTiers: [
    { level: 1, range: '三年以下有期徒刑或者拘役', condition: '数额较大（6万元以上不满100万元）', minMonths: 1, maxMonths: 36 },
    { level: 2, range: '三年以上十年以下有期徒刑', condition: '数额巨大（100万元以上不满1500万元）', minMonths: 36, maxMonths: 120 },
    { level: 3, range: '十年以上有期徒刑或者无期徒刑', condition: '数额特别巨大（1500万元以上）', minMonths: 120, maxMonths: -1 },
  ],
  basePointRules: [
    { tierId: 1, description: '职务侵占数额6万元以上的，量刑起点为有期徒刑六个月至一年', startMonths: 6, increasePerUnit: 1, unit: '每增加3万元增加一个月刑期' },
    { tierId: 2, description: '职务侵占数额100万元以上的，量刑起点为有期徒刑三年至四年', startMonths: 36, increasePerUnit: 1, unit: '每增加10万元增加一个月刑期' },
    { tierId: 3, description: '职务侵占数额1500万元以上的，量刑起点为有期徒刑十年至十一年', startMonths: 120, increasePerUnit: 1, unit: '每增加50万元增加一个月刑期' },
  ],
  inputFields: [
    { key: 'amount', label: '侵占金额', type: 'number', unit: '元', required: true, placeholder: '请输入侵占金额' },
    { key: 'unitType', label: '单位类型', type: 'select', options: [
      { label: '公司', value: 'company' },
      { label: '企业', value: 'enterprise' },
      { label: '其他单位', value: 'other' },
    ]},
  ],
};
