// 量刑档次
export interface SentencingTier {
  level: number;
  range: string; // 如 "三年以下有期徒刑、拘役或者管制"
  condition: string; // 如 "数额较大"
  minMonths: number; // 最低刑期（月）
  maxMonths: number; // 最高刑期（月），-1 表示无期徒刑，-2 表示死刑
}

// 量刑起点规则
export interface BasePointRule {
  tierId: number; // 对应量刑档次
  description: string; // 规则描述
  startMonths: number; // 量刑起点（月）
  increasePerUnit?: number; // 每增加一个单位增加的月数
  unit?: string; // 单位描述，如 "每增加1万元"
}

// 犯罪事实输入字段
export interface CrimeInputField {
  key: string;
  label: string;
  type: 'number' | 'select' | 'text';
  options?: { label: string; value: string | number }[];
  unit?: string; // 如 "元"、"克"
  placeholder?: string;
  required?: boolean;
}

// 罪名数据
export interface Crime {
  id: string;
  name: string;
  lawSource: string; // 法律依据，如 "刑法第264条"
  category: CrimeCategory;
  description: string; // 罪名简述
  sentencingTiers: SentencingTier[];
  basePointRules: BasePointRule[];
  inputFields: CrimeInputField[]; // 动态表单字段
  specialRules?: string[]; // 特殊规定
}

// 刑法罪名分类
export type CrimeCategory =
  | '危害国家安全罪'
  | '危害公共安全罪'
  | '破坏社会主义市场经济秩序罪'
  | '侵犯公民人身权利、民主权利罪'
  | '侵犯财产罪'
  | '妨害社会管理秩序罪'
  | '危害国防利益罪'
  | '贪污贿赂罪'
  | '渎职罪'
  | '军人违反职责罪';

// 量刑情节效果
export type CircumstanceEffect = '免除' | '减轻' | '从轻' | '从重' | '加重';

// 量刑情节类型
export type CircumstanceType = '法定' | '酌定';

// 量刑情节
export interface SentencingCircumstance {
  id: string;
  name: string;
  type: CircumstanceType;
  effect: CircumstanceEffect;
  adjustmentRange: [number, number]; // 调节比例范围，如 [0.1, 0.4] 表示 10%-40%
  description: string;
  legalBasis: string;
  applicableCrimes?: string[]; // 适用的罪名 ID，空表示通用
}

// 省级量刑细则
export interface ProvincialRule {
  province: string;
  crimeId: string;
  amountThresholds?: {
    tier1?: number; // 数额较大起点
    tier2?: number; // 数额巨大起点
    tier3?: number; // 数额特别巨大起点
  };
  specificRules?: string[];
}

// 参考案例
export interface CaseReference {
  id: string;
  caseNumber: string; // 案号
  crimeName: string;
  defendant: string;
  circumstances: string[];
  sentence: string;
  court: string;
  year: number;
  province: string;
  summary: string;
}

// 量刑计算输入
export interface SentencingInput {
  crimeId: string;
  crimeDetails: Record<string, number | string>;
  circumstances: string[]; // 选中的量刑情节 ID
  province?: string;
}

// 量刑计算结果
export interface SentencingResult {
  crime: Crime;
  selectedTier: SentencingTier;
  basePoint: number; // 量刑起点（月）
  baseSentence: number; // 基准刑（月）
  adjustments: {
    circumstance: SentencingCircumstance;
    adjustmentMonths: number;
    ratio: number;
  }[];
  finalRange: {
    min: number; // 最终刑期下限（月）
    max: number; // 最终刑期上限（月）
  };
  suggestedSentence: number; // 建议刑期（月）
  explanation: string[]; // 计算过程说明
}

// 月数转换为刑期描述
export function monthsToDescription(months: number): string {
  if (months <= 0) return '免予刑事处罚';
  if (months === -1) return '无期徒刑';
  if (months === -2) return '死刑';
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  if (years === 0) return `${remainingMonths}个月`;
  if (remainingMonths === 0) return `${years}年`;
  return `${years}年${remainingMonths}个月`;
}
