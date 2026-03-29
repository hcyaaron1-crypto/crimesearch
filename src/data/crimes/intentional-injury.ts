import { Crime } from '@/lib/types';

export const intentionalInjury: Crime = {
  id: 'intentional-injury',
  name: '故意伤害罪',
  lawSource: '刑法第234条',
  category: '侵犯公民人身权利、民主权利罪',
  description: '故意伤害他人身体的，处三年以下有期徒刑、拘役或者管制。犯前款罪，致人重伤的，处三年以上十年以下有期徒刑；致人死亡或者以特别残忍手段致人重伤造成严重残疾的，处十年以上有期徒刑、无期徒刑或者死刑。',
  sentencingTiers: [
    { level: 1, range: '三年以下有期徒刑、拘役或者管制', condition: '致人轻伤', minMonths: 1, maxMonths: 36 },
    { level: 2, range: '三年以上十年以下有期徒刑', condition: '致人重伤', minMonths: 36, maxMonths: 120 },
    { level: 3, range: '十年以上有期徒刑、无期徒刑或者死刑', condition: '致人死亡或以特别残忍手段致人重伤造成严重残疾', minMonths: 120, maxMonths: -2 },
  ],
  basePointRules: [
    { tierId: 1, description: '致一人轻伤的，量刑起点为有期徒刑六个月至一年六个月', startMonths: 6 },
    { tierId: 2, description: '致一人重伤的，量刑起点为有期徒刑三年至四年', startMonths: 36 },
    { tierId: 3, description: '致一人死亡的，量刑起点为有期徒刑十年至十五年', startMonths: 120 },
  ],
  inputFields: [
    { key: 'injuryLevel', label: '伤害程度', type: 'select', required: true, options: [
      { label: '轻伤一级', value: 'minor1' },
      { label: '轻伤二级', value: 'minor2' },
      { label: '重伤一级', value: 'serious1' },
      { label: '重伤二级', value: 'serious2' },
      { label: '死亡', value: 'death' },
    ]},
    { key: 'victimCount', label: '被害人数', type: 'number', required: true, placeholder: '请输入被害人数量' },
    { key: 'disabilityLevel', label: '残疾等级', type: 'select', options: [
      { label: '无残疾', value: 'none' },
      { label: '十级残疾', value: '10' },
      { label: '九级残疾', value: '9' },
      { label: '八级残疾', value: '8' },
      { label: '七级残疾', value: '7' },
      { label: '六级残疾', value: '6' },
      { label: '五级及以上残疾', value: '5' },
    ]},
    { key: 'method', label: '伤害手段', type: 'select', options: [
      { label: '一般手段', value: 'normal' },
      { label: '特别残忍手段', value: 'cruel' },
    ]},
  ],
  specialRules: [
    '致人重伤造成严重残疾（六级以上）的，可以在十年以上有期徒刑的幅度内确定量刑起点',
    '雇凶伤害他人的，可以增加基准刑的20%以下',
  ],
};
