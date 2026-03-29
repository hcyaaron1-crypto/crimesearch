import { Crime } from '@/lib/types';

export const robbery: Crime = {
  id: 'robbery',
  name: '抢劫罪',
  lawSource: '刑法第263条',
  category: '侵犯财产罪',
  description: '以暴力、胁迫或者其他方法抢劫公私财物的，处三年以上十年以下有期徒刑，并处罚金；有加重情形的，处十年以上有期徒刑、无期徒刑或者死刑，并处罚金或者没收财产。',
  sentencingTiers: [
    { level: 1, range: '三年以上十年以下有期徒刑', condition: '一般情节', minMonths: 36, maxMonths: 120 },
    { level: 2, range: '十年以上有期徒刑、无期徒刑或者死刑', condition: '入户抢劫、在公共交通工具上抢劫等加重情形', minMonths: 120, maxMonths: -2 },
  ],
  basePointRules: [
    { tierId: 1, description: '抢劫一次的，量刑起点为有期徒刑三年至五年', startMonths: 36, increasePerUnit: 3, unit: '每增加一次抢劫增加三个月刑期' },
    { tierId: 2, description: '具有加重情形的，量刑起点为有期徒刑十年至十二年', startMonths: 120 },
  ],
  inputFields: [
    { key: 'amount', label: '抢劫金额', type: 'number', unit: '元', placeholder: '请输入抢劫金额' },
    { key: 'times', label: '抢劫次数', type: 'number', required: true, placeholder: '请输入抢劫次数' },
    { key: 'aggravating', label: '加重情形', type: 'select', options: [
      { label: '无', value: 'none' },
      { label: '入户抢劫', value: 'home' },
      { label: '在公共交通工具上抢劫', value: 'transport' },
      { label: '抢劫银行或其他金融机构', value: 'bank' },
      { label: '多次抢劫或抢劫数额巨大', value: 'multiple_large' },
      { label: '致人重伤、死亡', value: 'injury_death' },
      { label: '冒充军警抢劫', value: 'impersonate' },
      { label: '持枪抢劫', value: 'gun' },
    ]},
    { key: 'injuryResult', label: '人身伤害结果', type: 'select', options: [
      { label: '无人身伤害', value: 'none' },
      { label: '致人轻伤', value: 'minor' },
      { label: '致人重伤', value: 'serious' },
      { label: '致人死亡', value: 'death' },
    ]},
  ],
  specialRules: [
    '入户抢劫、在公共交通工具上抢劫等八种加重情形，处十年以上有期徒刑、无期徒刑或者死刑',
    '转化型抢劫（刑法第269条）同样适用本罪量刑标准',
  ],
};
