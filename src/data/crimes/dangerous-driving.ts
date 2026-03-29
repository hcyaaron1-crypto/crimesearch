import { Crime } from '@/lib/types';

export const dangerousDriving: Crime = {
  id: 'dangerous-driving',
  name: '危险驾驶罪',
  lawSource: '刑法第133条之一',
  category: '危害公共安全罪',
  description: '在道路上驾驶机动车，有追逐竞驶情节恶劣、醉酒驾驶、从事校车或旅客运输严重超载超速、违规运输危险化学品危及公共安全等情形的，处拘役，并处罚金。',
  sentencingTiers: [
    { level: 1, range: '拘役', condition: '醉酒驾驶或其他危险驾驶情形', minMonths: 1, maxMonths: 6 },
  ],
  basePointRules: [
    { tierId: 1, description: '血液酒精含量80-150mg/100ml的，量刑起点为拘役一个月', startMonths: 1, increasePerUnit: 1, unit: '血液酒精含量每增加50mg/100ml增加一个月刑期' },
  ],
  inputFields: [
    { key: 'bac', label: '血液酒精含量', type: 'number', unit: 'mg/100ml', required: true, placeholder: '请输入血液酒精含量' },
    { key: 'drivingType', label: '驾驶情形', type: 'select', required: true, options: [
      { label: '醉酒驾驶', value: 'drunk' },
      { label: '追逐竞驶', value: 'racing' },
      { label: '严重超载超速', value: 'overload' },
      { label: '违规运输危险化学品', value: 'chemical' },
    ]},
    { key: 'accident', label: '是否发生事故', type: 'select', options: [
      { label: '未发生事故', value: 'no' },
      { label: '发生事故（未构成交通肇事罪）', value: 'minor' },
    ]},
  ],
  specialRules: [
    '醉酒驾驶机动车的标准为血液酒精含量80mg/100ml以上',
    '情节轻微的，可以免予刑事处罚',
    '醉驾同时构成交通肇事罪的，按处罚较重的规定定罪处罚',
  ],
};
