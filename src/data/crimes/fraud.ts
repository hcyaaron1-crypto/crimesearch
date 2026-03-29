import { Crime } from '@/lib/types';

export const fraud: Crime = {
  id: 'fraud',
  name: '诈骗罪',
  lawSource: '刑法第266条',
  category: '侵犯财产罪',
  description: '诈骗公私财物，数额较大的，处三年以下有期徒刑、拘役或者管制，并处或者单处罚金；数额巨大或者有其他严重情节的，处三年以上十年以下有期徒刑，并处罚金；数额特别巨大或者有其他特别严重情节的，处十年以上有期徒刑或者无期徒刑，并处罚金或者没收财产。',
  sentencingTiers: [
    { level: 1, range: '三年以下有期徒刑、拘役或者管制', condition: '数额较大', minMonths: 1, maxMonths: 36 },
    { level: 2, range: '三年以上十年以下有期徒刑', condition: '数额巨大或有其他严重情节', minMonths: 36, maxMonths: 120 },
    { level: 3, range: '十年以上有期徒刑或者无期徒刑', condition: '数额特别巨大或有其他特别严重情节', minMonths: 120, maxMonths: -1 },
  ],
  basePointRules: [
    { tierId: 1, description: '达到数额较大起点的，量刑起点为有期徒刑六个月至一年', startMonths: 6, increasePerUnit: 1, unit: '每增加2000元增加一个月刑期' },
    { tierId: 2, description: '达到数额巨大起点的，量刑起点为有期徒刑三年', startMonths: 36, increasePerUnit: 1, unit: '每增加1万元增加一个月刑期' },
    { tierId: 3, description: '达到数额特别巨大起点的，量刑起点为有期徒刑十年', startMonths: 120, increasePerUnit: 1, unit: '每增加1万元增加一个月刑期' },
  ],
  inputFields: [
    { key: 'amount', label: '诈骗金额', type: 'number', unit: '元', required: true, placeholder: '请输入诈骗金额' },
    { key: 'victimCount', label: '被害人数', type: 'number', placeholder: '请输入被害人数量' },
    { key: 'fraudType', label: '诈骗类型', type: 'select', options: [
      { label: '普通诈骗', value: 'normal' },
      { label: '电信网络诈骗', value: 'telecom' },
      { label: '集资诈骗', value: 'fundraising' },
    ]},
  ],
  specialRules: [
    '电信网络诈骗数额标准按普通诈骗的50%掌握',
    '诈骗近亲属的财物，近亲属谅解的，一般可不按犯罪处理',
  ],
};
