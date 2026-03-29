import { ProvincialRule } from '@/lib/types';

export const provincialRules: ProvincialRule[] = [
  // 北京
  { province: '北京', crimeId: 'theft', amountThresholds: { tier1: 2000, tier2: 60000, tier3: 400000 } },
  { province: '北京', crimeId: 'fraud', amountThresholds: { tier1: 5000, tier2: 100000, tier3: 500000 } },

  // 上海
  { province: '上海', crimeId: 'theft', amountThresholds: { tier1: 2000, tier2: 60000, tier3: 400000 } },
  { province: '上海', crimeId: 'fraud', amountThresholds: { tier1: 5000, tier2: 100000, tier3: 500000 } },

  // 广东
  { province: '广东', crimeId: 'theft', amountThresholds: { tier1: 3000, tier2: 100000, tier3: 500000 } },
  { province: '广东', crimeId: 'fraud', amountThresholds: { tier1: 6000, tier2: 100000, tier3: 500000 } },

  // 浙江
  { province: '浙江', crimeId: 'theft', amountThresholds: { tier1: 3000, tier2: 80000, tier3: 400000 } },
  { province: '浙江', crimeId: 'fraud', amountThresholds: { tier1: 6000, tier2: 100000, tier3: 500000 } },

  // 江苏
  { province: '江苏', crimeId: 'theft', amountThresholds: { tier1: 2000, tier2: 60000, tier3: 400000 } },
  { province: '江苏', crimeId: 'fraud', amountThresholds: { tier1: 6000, tier2: 100000, tier3: 500000 } },

  // 四川
  { province: '四川', crimeId: 'theft', amountThresholds: { tier1: 2000, tier2: 50000, tier3: 350000 } },
  { province: '四川', crimeId: 'fraud', amountThresholds: { tier1: 5000, tier2: 50000, tier3: 500000 } },

  // 山东
  { province: '山东', crimeId: 'theft', amountThresholds: { tier1: 2000, tier2: 60000, tier3: 400000 } },
  { province: '山东', crimeId: 'fraud', amountThresholds: { tier1: 6000, tier2: 100000, tier3: 500000 } },

  // 河南
  { province: '河南', crimeId: 'theft', amountThresholds: { tier1: 2000, tier2: 50000, tier3: 350000 } },
  { province: '河南', crimeId: 'fraud', amountThresholds: { tier1: 5000, tier2: 50000, tier3: 500000 } },

  // 湖北
  { province: '湖北', crimeId: 'theft', amountThresholds: { tier1: 2000, tier2: 50000, tier3: 400000 } },
  { province: '湖北', crimeId: 'fraud', amountThresholds: { tier1: 5000, tier2: 50000, tier3: 500000 } },

  // 湖南
  { province: '湖南', crimeId: 'theft', amountThresholds: { tier1: 2000, tier2: 50000, tier3: 350000 } },
  { province: '湖南', crimeId: 'fraud', amountThresholds: { tier1: 5000, tier2: 50000, tier3: 500000 } },

  // 福建
  { province: '福建', crimeId: 'theft', amountThresholds: { tier1: 3000, tier2: 100000, tier3: 500000 } },
  { province: '福建', crimeId: 'fraud', amountThresholds: { tier1: 5000, tier2: 100000, tier3: 500000 } },

  // 重庆
  { province: '重庆', crimeId: 'theft', amountThresholds: { tier1: 2000, tier2: 50000, tier3: 350000 } },
  { province: '重庆', crimeId: 'fraud', amountThresholds: { tier1: 5000, tier2: 50000, tier3: 500000 } },
];

export const allProvinces = [
  '北京', '上海', '广东', '浙江', '江苏', '四川', '山东',
  '河南', '湖北', '湖南', '福建', '重庆', '天津', '河北',
  '辽宁', '吉林', '黑龙江', '安徽', '江西', '广西', '云南',
  '贵州', '陕西', '甘肃', '山西', '内蒙古', '海南', '宁夏',
  '青海', '西藏', '新疆',
];

export function getProvincialRule(province: string, crimeId: string): ProvincialRule | undefined {
  return provincialRules.find((r) => r.province === province && r.crimeId === crimeId);
}
