import { Crime } from '@/lib/types';

export const drugPossession: Crime = {
  id: 'drug-possession',
  name: '非法持有毒品罪',
  lawSource: '刑法第348条',
  category: '妨害社会管理秩序罪',
  description: '非法持有鸦片一千克以上、海洛因或者甲基苯丙胺五十克以上或者其他毒品数量大的，处七年以上有期徒刑或者无期徒刑，并处罚金；非法持有上述毒品，数量较大的，处三年以下有期徒刑、拘役或者管制，并处罚金；情节严重的，处三年以上七年以下有期徒刑，并处罚金。',
  sentencingTiers: [
    { level: 1, range: '三年以下有期徒刑、拘役或者管制', condition: '数量较大', minMonths: 1, maxMonths: 36 },
    { level: 2, range: '三年以上七年以下有期徒刑', condition: '情节严重', minMonths: 36, maxMonths: 84 },
    { level: 3, range: '七年以上有期徒刑或者无期徒刑', condition: '数量大', minMonths: 84, maxMonths: -1 },
  ],
  basePointRules: [
    { tierId: 1, description: '非法持有海洛因10克以上不满50克的，量刑起点为有期徒刑六个月至一年', startMonths: 6, increasePerUnit: 1, unit: '每增加5克增加一个月刑期' },
    { tierId: 2, description: '情节严重的，量刑起点为有期徒刑三年至四年', startMonths: 36 },
    { tierId: 3, description: '非法持有海洛因50克以上的，量刑起点为有期徒刑七年至八年', startMonths: 84, increasePerUnit: 1, unit: '每增加10克增加一个月刑期' },
  ],
  inputFields: [
    { key: 'drugType', label: '毒品种类', type: 'select', required: true, options: [
      { label: '海洛因', value: 'heroin' },
      { label: '甲基苯丙胺（冰毒）', value: 'meth' },
      { label: '大麻', value: 'cannabis' },
      { label: '其他毒品', value: 'other' },
    ]},
    { key: 'weight', label: '毒品数量', type: 'number', unit: '克', required: true, placeholder: '请输入毒品数量（克）' },
  ],
  specialRules: [
    '非法持有海洛因或甲基苯丙胺10克以上不满50克为"数量较大"',
    '非法持有海洛因或甲基苯丙胺50克以上为"数量大"',
    '不能证明持有毒品用于贩卖的，以非法持有毒品罪定罪',
    '吸毒者在购买、运输、存储毒品过程中被查获的，如没有证据证明其是为了贩卖，按非法持有毒品罪定罪',
  ],
};
