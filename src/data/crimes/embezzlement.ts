import { Crime } from '@/lib/types';

export const embezzlement: Crime = {
  id: 'embezzlement',
  name: '贪污罪',
  lawSource: '刑法第382条、第383条',
  category: '贪污贿赂罪',
  description: '国家工作人员利用职务上的便利，侵吞、窃取、骗取或者以其他手段非法占有公共财物的，是贪污罪。',
  sentencingTiers: [
    { level: 1, range: '三年以下有期徒刑或者拘役', condition: '数额较大（3万元以上不满20万元）或情节较重', minMonths: 1, maxMonths: 36 },
    { level: 2, range: '三年以上十年以下有期徒刑', condition: '数额巨大（20万元以上不满300万元）或情节严重', minMonths: 36, maxMonths: 120 },
    { level: 3, range: '十年以上有期徒刑、无期徒刑或者死刑', condition: '数额特别巨大（300万元以上）或情节特别严重', minMonths: 120, maxMonths: -2 },
  ],
  basePointRules: [
    { tierId: 1, description: '贪污数额3万元以上的，量刑起点为有期徒刑六个月至一年', startMonths: 6, increasePerUnit: 1, unit: '每增加1万元增加一个月刑期' },
    { tierId: 2, description: '贪污数额20万元以上的，量刑起点为有期徒刑三年至四年', startMonths: 36, increasePerUnit: 1, unit: '每增加5万元增加一个月刑期' },
    { tierId: 3, description: '贪污数额300万元以上的，量刑起点为有期徒刑十年至十二年', startMonths: 120, increasePerUnit: 1, unit: '每增加50万元增加一个月刑期' },
  ],
  inputFields: [
    { key: 'amount', label: '贪污金额', type: 'number', unit: '元', required: true, placeholder: '请输入贪污金额' },
    { key: 'method', label: '贪污手段', type: 'select', options: [
      { label: '侵吞', value: 'misappropriate' },
      { label: '窃取', value: 'steal' },
      { label: '骗取', value: 'defraud' },
      { label: '其他手段', value: 'other' },
    ]},
  ],
  specialRules: [
    '在提起公诉前如实供述自己罪行、真诚悔罪、积极退赃，可以从轻处罚',
    '犯贪污罪，有第三项规定情形被判处死刑缓期执行的，法院可以决定在其死缓减为无期后终身监禁',
  ],
};
