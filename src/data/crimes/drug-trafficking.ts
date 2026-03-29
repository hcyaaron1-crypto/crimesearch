import { Crime } from '@/lib/types';

export const drugTrafficking: Crime = {
  id: 'drug-trafficking',
  name: '贩卖毒品罪',
  lawSource: '刑法第347条',
  category: '妨害社会管理秩序罪',
  description: '走私、贩卖、运输、制造毒品，无论数量多少，都应当追究刑事责任，予以刑事处罚。',
  sentencingTiers: [
    { level: 1, range: '三年以下有期徒刑、拘役或者管制', condition: '少量毒品', minMonths: 1, maxMonths: 36 },
    { level: 2, range: '三年以上七年以下有期徒刑', condition: '情节严重', minMonths: 36, maxMonths: 84 },
    { level: 3, range: '七年以上有期徒刑、无期徒刑或者死刑', condition: '数量大', minMonths: 84, maxMonths: -2 },
  ],
  basePointRules: [
    { tierId: 1, description: '贩卖海洛因不满10克的，量刑起点为有期徒刑六个月至一年', startMonths: 6, increasePerUnit: 2, unit: '每增加1克增加两个月刑期' },
    { tierId: 2, description: '贩卖海洛因10克以上不满50克的，量刑起点为有期徒刑三年至四年', startMonths: 36, increasePerUnit: 1, unit: '每增加5克增加一个月刑期' },
    { tierId: 3, description: '贩卖海洛因50克以上的，量刑起点为有期徒刑十五年或无期徒刑', startMonths: 180 },
  ],
  inputFields: [
    { key: 'drugType', label: '毒品种类', type: 'select', required: true, options: [
      { label: '海洛因', value: 'heroin' },
      { label: '甲基苯丙胺（冰毒）', value: 'meth' },
      { label: '大麻', value: 'cannabis' },
      { label: '可卡因', value: 'cocaine' },
      { label: '氯胺酮（K粉）', value: 'ketamine' },
      { label: '其他毒品', value: 'other' },
    ]},
    { key: 'weight', label: '毒品数量', type: 'number', unit: '克', required: true, placeholder: '请输入毒品数量（克）' },
    { key: 'actionType', label: '行为类型', type: 'select', required: true, options: [
      { label: '贩卖', value: 'selling' },
      { label: '运输', value: 'transport' },
      { label: '制造', value: 'manufacture' },
      { label: '走私', value: 'smuggling' },
    ]},
  ],
  specialRules: [
    '甲基苯丙胺（冰毒）的数量标准按海洛因的同等标准掌握',
    '利用、教唆未成年人贩卖毒品的，从重处罚',
    '向未成年人出售毒品的，从重处罚',
  ],
};
