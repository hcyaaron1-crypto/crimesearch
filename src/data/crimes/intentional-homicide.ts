import { Crime } from '@/lib/types';

export const intentionalHomicide: Crime = {
  id: 'intentional-homicide',
  name: '故意杀人罪',
  lawSource: '刑法第232条',
  category: '侵犯公民人身权利、民主权利罪',
  description: '故意杀人的，处死刑、无期徒刑或者十年以上有期徒刑；情节较轻的，处三年以上十年以下有期徒刑。',
  sentencingTiers: [
    { level: 1, range: '三年以上十年以下有期徒刑', condition: '情节较轻', minMonths: 36, maxMonths: 120 },
    { level: 2, range: '十年以上有期徒刑、无期徒刑或者死刑', condition: '一般情节', minMonths: 120, maxMonths: -2 },
  ],
  basePointRules: [
    { tierId: 1, description: '情节较轻的故意杀人，量刑起点为有期徒刑三年至五年', startMonths: 36 },
    { tierId: 2, description: '故意杀人致一人死亡的，量刑起点为有期徒刑十二年至十五年', startMonths: 144 },
  ],
  inputFields: [
    { key: 'result', label: '犯罪结果', type: 'select', required: true, options: [
      { label: '未遂（未致死）', value: 'attempted' },
      { label: '致人死亡', value: 'death' },
      { label: '致人重伤', value: 'serious_injury' },
    ]},
    { key: 'victimCount', label: '被害人数', type: 'number', required: true, placeholder: '请输入被害人数量' },
    { key: 'severity', label: '情节轻重', type: 'select', required: true, options: [
      { label: '情节较轻（义愤杀人、防卫过当等）', value: 'minor' },
      { label: '一般情节', value: 'normal' },
      { label: '情节恶劣', value: 'severe' },
    ]},
  ],
  specialRules: [
    '防卫过当致人死亡的，属于情节较轻',
    '义愤杀人、因被害人过错引发的，属于情节较轻',
    '故意杀人未遂的，可以比照既遂从轻或减轻处罚',
  ],
};
