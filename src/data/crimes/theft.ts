import { Crime } from '@/lib/types';

export const theft: Crime = {
  id: 'theft',
  name: '盗窃罪',
  lawSource: '刑法第264条',
  category: '侵犯财产罪',
  description: '盗窃公私财物，数额较大的，或者多次盗窃、入户盗窃、携带凶器盗窃、扒窃的，处三年以下有期徒刑、拘役或者管制，并处或者单处罚金；数额巨大或者有其他严重情节的，处三年以上十年以下有期徒刑，并处罚金；数额特别巨大或者有其他特别严重情节的，处十年以上有期徒刑或者无期徒刑，并处罚金或者没收财产。',
  sentencingTiers: [
    { level: 1, range: '三年以下有期徒刑、拘役或者管制', condition: '数额较大或多次盗窃、入户盗窃、携带凶器盗窃、扒窃', minMonths: 1, maxMonths: 36 },
    { level: 2, range: '三年以上十年以下有期徒刑', condition: '数额巨大或有其他严重情节', minMonths: 36, maxMonths: 120 },
    { level: 3, range: '十年以上有期徒刑或者无期徒刑', condition: '数额特别巨大或有其他特别严重情节', minMonths: 120, maxMonths: -1 },
  ],
  basePointRules: [
    { tierId: 1, description: '达到数额较大起点的，量刑起点为有期徒刑六个月', startMonths: 6, increasePerUnit: 1, unit: '每增加1500元增加一个月刑期' },
    { tierId: 2, description: '达到数额巨大起点的，量刑起点为有期徒刑三年', startMonths: 36, increasePerUnit: 1, unit: '每增加1万元增加一个月刑期' },
    { tierId: 3, description: '达到数额特别巨大起点的，量刑起点为有期徒刑十年', startMonths: 120, increasePerUnit: 1, unit: '每增加1万元增加一个月刑期' },
  ],
  inputFields: [
    { key: 'amount', label: '盗窃金额', type: 'number', unit: '元', required: true, placeholder: '请输入盗窃金额' },
    { key: 'method', label: '盗窃方式', type: 'select', options: [
      { label: '普通盗窃', value: 'normal' },
      { label: '多次盗窃', value: 'multiple' },
      { label: '入户盗窃', value: 'burglary' },
      { label: '携带凶器盗窃', value: 'armed' },
      { label: '扒窃', value: 'pickpocket' },
    ]},
    { key: 'times', label: '盗窃次数', type: 'number', placeholder: '请输入盗窃次数' },
  ],
  specialRules: [
    '多次盗窃、入户盗窃、携带凶器盗窃、扒窃的，不论数额大小均可构成盗窃罪',
    '盗窃数额达到"数额较大"标准的50%，且有特定情形的，可以追诉',
  ],
};
