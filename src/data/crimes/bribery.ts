import { Crime } from '@/lib/types';

export const bribery: Crime = {
  id: 'bribery',
  name: '受贿罪',
  lawSource: '刑法第385条、第386条',
  category: '贪污贿赂罪',
  description: '国家工作人员利用职务上的便利，索取他人财物的，或者非法收受他人财物，为他人谋取利益的，是受贿罪。受贿罪的处罚依照贪污罪的规定。',
  sentencingTiers: [
    { level: 1, range: '三年以下有期徒刑或者拘役', condition: '数额较大（3万元以上不满20万元）或情节较重', minMonths: 1, maxMonths: 36 },
    { level: 2, range: '三年以上十年以下有期徒刑', condition: '数额巨大（20万元以上不满300万元）或情节严重', minMonths: 36, maxMonths: 120 },
    { level: 3, range: '十年以上有期徒刑、无期徒刑或者死刑', condition: '数额特别巨大（300万元以上）或情节特别严重', minMonths: 120, maxMonths: -2 },
  ],
  basePointRules: [
    { tierId: 1, description: '受贿数额3万元以上的，量刑起点为有期徒刑六个月至一年', startMonths: 6, increasePerUnit: 1, unit: '每增加1万元增加一个月刑期' },
    { tierId: 2, description: '受贿数额20万元以上的，量刑起点为有期徒刑三年至四年', startMonths: 36, increasePerUnit: 1, unit: '每增加5万元增加一个月刑期' },
    { tierId: 3, description: '受贿数额300万元以上的，量刑起点为有期徒刑十年至十二年', startMonths: 120, increasePerUnit: 1, unit: '每增加50万元增加一个月刑期' },
  ],
  inputFields: [
    { key: 'amount', label: '受贿金额', type: 'number', unit: '元', required: true, placeholder: '请输入受贿金额' },
    { key: 'briberyType', label: '受贿方式', type: 'select', required: true, options: [
      { label: '索贿', value: 'extortion' },
      { label: '收受贿赂', value: 'acceptance' },
    ]},
    { key: 'position', label: '职务级别', type: 'select', options: [
      { label: '一般国家工作人员', value: 'normal' },
      { label: '科级及以下', value: 'section' },
      { label: '处级', value: 'division' },
      { label: '厅局级', value: 'bureau' },
      { label: '省部级及以上', value: 'minister' },
    ]},
  ],
  specialRules: [
    '索贿的从重处罚',
    '受贿数额在1万元以上不满3万元，具有特定情节的，依照第一档量刑',
    '在提起公诉前如实供述自己罪行、真诚悔罪、积极退赃，可以从轻处罚',
  ],
};
