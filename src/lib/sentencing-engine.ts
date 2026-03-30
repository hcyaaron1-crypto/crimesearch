import { Crime, SentencingCircumstance, SentencingResult, ProvincialRule, monthsToDescription } from './types';
import { getCircumstanceById } from '@/data/circumstances';
import { getProvincialRule } from '@/data/provincial-rules';

/**
 * 量刑计算引擎
 * 遵循最高人民法院《关于常见犯罪的量刑指导意见》
 *
 * 计算步骤：
 * 1. 确定量刑起点
 * 2. 确定基准刑
 * 3. 根据量刑情节调节基准刑
 * 4. 综合考虑确定宣告刑范围（受档次上下限约束）
 */

// 安全获取数值
function safeNumber(val: unknown, fallback = 0): number {
  const n = Number(val);
  return isNaN(n) ? fallback : n;
}

// 安全获取字符串
function safeString(val: unknown, fallback = ''): string {
  return typeof val === 'string' ? val : fallback;
}

// 获取数额标准（优先使用省级细则）
function getAmountThresholds(
  crime: Crime,
  province?: string
): { tier1: number; tier2: number; tier3: number } {
  // 默认标准
  const defaults: Record<string, { tier1: number; tier2: number; tier3: number }> = {
    'theft': { tier1: 3000, tier2: 60000, tier3: 500000 },
    'fraud': { tier1: 5000, tier2: 60000, tier3: 500000 },
    'bribery': { tier1: 30000, tier2: 200000, tier3: 3000000 },
    'embezzlement': { tier1: 30000, tier2: 200000, tier3: 3000000 },
    'embezzlement-occupation': { tier1: 60000, tier2: 1000000, tier3: 15000000 },
    'contract-fraud': { tier1: 20000, tier2: 200000, tier3: 2000000 },
  };

  const defaultThreshold = defaults[crime.id] || { tier1: 0, tier2: 0, tier3: 0 };

  // 如果选择了省份，尝试获取省级标准
  if (province) {
    const rule = getProvincialRule(province, crime.id);
    if (rule?.amountThresholds) {
      return {
        tier1: rule.amountThresholds.tier1 ?? defaultThreshold.tier1,
        tier2: rule.amountThresholds.tier2 ?? defaultThreshold.tier2,
        tier3: rule.amountThresholds.tier3 ?? defaultThreshold.tier3,
      };
    }
  }

  return defaultThreshold;
}

// 根据犯罪事实确定量刑档次
function determineTier(
  crime: Crime,
  details: Record<string, number | string>,
  province?: string
): number {
  const amount = safeNumber(details.amount);
  const injuryLevel = safeString(details.injuryLevel);
  const escaped = safeString(details.escaped);
  const aggravating = safeString(details.aggravating);
  const weight = safeNumber(details.weight);
  const severity = safeString(details.severity);
  const purpose = safeString(details.purpose);
  const deathCount = safeNumber(details.deathCount);
  const illegalIncome = safeNumber(details.illegalIncome);

  // 获取数额标准（考虑省级差异）
  const thresholds = getAmountThresholds(crime, province);

  switch (crime.id) {
    case 'theft':
      if (amount >= thresholds.tier3) return 3;
      if (amount >= thresholds.tier2) return 2;
      return 1;

    case 'fraud':
      if (amount >= thresholds.tier3) return 3;
      if (amount >= thresholds.tier2) return 2;
      return 1;

    case 'intentional-injury':
      if (injuryLevel === 'death' || (injuryLevel === 'serious1' && safeString(details.method) === 'cruel')) return 3;
      if (injuryLevel === 'serious1' || injuryLevel === 'serious2') return 2;
      return 1;

    case 'intentional-homicide':
      if (severity === 'minor') return 1;
      return 2;

    case 'robbery':
      if (aggravating && aggravating !== 'none') return 2;
      return 1;

    case 'traffic-accident':
      if (escaped === 'death') return 3;
      if (escaped === 'yes' || deathCount >= 3) return 2;
      return 1;

    case 'dangerous-driving':
      return 1;

    case 'drug-trafficking':
      if (weight >= 50) return 3;
      if (weight >= 10) return 2;
      return 1;

    case 'drug-possession':
      if (weight >= 50) return 3;
      if (weight >= 25) return 2;
      return 1;

    case 'bribery':
      if (amount >= thresholds.tier3) return 3;
      if (amount >= thresholds.tier2) return 2;
      return 1;

    case 'embezzlement':
      if (amount >= thresholds.tier3) return 3;
      if (amount >= thresholds.tier2) return 2;
      return 1;

    case 'misappropriation':
      if (amount >= 5000000 || (purpose === 'illegal' && amount >= 2000000)) return 2;
      return 1;

    case 'illegal-business':
      if (illegalIncome >= 500000) return 2;
      return 1;

    case 'embezzlement-occupation':
      if (amount >= thresholds.tier3) return 3;
      if (amount >= thresholds.tier2) return 2;
      return 1;

    case 'contract-fraud':
      if (amount >= thresholds.tier3) return 3;
      if (amount >= thresholds.tier2) return 2;
      return 1;

    default:
      return 1;
  }
}

// 计算量刑起点
function calculateBasePoint(
  crime: Crime,
  tierLevel: number,
): { months: number; explanation: string } {
  const rule = crime.basePointRules.find((r) => r.tierId === tierLevel);
  if (!rule) {
    const fallback = crime.sentencingTiers[0]?.minMonths ?? 6;
    return { months: fallback, explanation: '使用默认量刑起点' };
  }
  return {
    months: rule.startMonths,
    explanation: `量刑起点：${rule.description}，确定为${monthsToDescription(rule.startMonths)}`,
  };
}

// 计算基准刑（在量刑起点基础上根据犯罪数额等增加）
function calculateBaseSentence(
  crime: Crime,
  tierLevel: number,
  basePoint: number,
  details: Record<string, number | string>,
  province?: string
): { months: number; explanation: string } {
  const rule = crime.basePointRules.find((r) => r.tierId === tierLevel);
  if (!rule || !rule.increasePerUnit) {
    return { months: basePoint, explanation: `基准刑与量刑起点相同：${monthsToDescription(basePoint)}` };
  }

  let additionalMonths = 0;
  const amount = safeNumber(details.amount);
  const weight = safeNumber(details.weight);
  const bac = safeNumber(details.bac);
  const times = safeNumber(details.times, 1);
  const illegalIncome = safeNumber(details.illegalIncome);

  const thresholds = getAmountThresholds(crime, province);

  switch (crime.id) {
    case 'theft':
      if (tierLevel === 1) additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier1) / 1500) * rule.increasePerUnit;
      else if (tierLevel === 2) additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier2) / 10000) * rule.increasePerUnit;
      else additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier3) / 10000) * rule.increasePerUnit;
      break;

    case 'fraud':
      if (tierLevel === 1) additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier1) / 2000) * rule.increasePerUnit;
      else if (tierLevel === 2) additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier2) / 10000) * rule.increasePerUnit;
      else additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier3) / 10000) * rule.increasePerUnit;
      break;

    case 'robbery':
      additionalMonths = Math.max(0, times - 1) * rule.increasePerUnit;
      break;

    case 'dangerous-driving':
      additionalMonths = Math.floor(Math.max(0, bac - 80) / 50) * rule.increasePerUnit;
      break;

    case 'drug-trafficking':
    case 'drug-possession':
      if (tierLevel === 1) additionalMonths = Math.floor(weight) * (rule.increasePerUnit || 2);
      else if (tierLevel === 2) additionalMonths = Math.floor(Math.max(0, weight - 10) / 5) * rule.increasePerUnit;
      else additionalMonths = Math.floor(Math.max(0, weight - 50) / 10) * rule.increasePerUnit;
      break;

    case 'bribery':
    case 'embezzlement':
      if (tierLevel === 1) additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier1) / 10000) * rule.increasePerUnit;
      else if (tierLevel === 2) additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier2) / 50000) * rule.increasePerUnit;
      else additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier3) / 500000) * rule.increasePerUnit;
      break;

    case 'misappropriation':
      additionalMonths = Math.floor(Math.max(0, amount - 50000) / 50000) * rule.increasePerUnit;
      break;

    case 'embezzlement-occupation':
      if (tierLevel === 1) additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier1) / 30000) * rule.increasePerUnit;
      else if (tierLevel === 2) additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier2) / 100000) * rule.increasePerUnit;
      else additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier3) / 500000) * rule.increasePerUnit;
      break;

    case 'contract-fraud':
      if (tierLevel === 1) additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier1) / 3500) * rule.increasePerUnit;
      else if (tierLevel === 2) additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier2) / 50000) * rule.increasePerUnit;
      else additionalMonths = Math.floor(Math.max(0, amount - thresholds.tier3) / 200000) * rule.increasePerUnit;
      break;

    case 'illegal-business':
      additionalMonths = Math.floor(Math.max(0, illegalIncome - 50000) / 10000) * (rule.increasePerUnit || 1);
      break;

    default:
      break;
  }

  // 基准刑不超过该档次上限
  const tier = crime.sentencingTiers.find((t) => t.level === tierLevel);
  const maxMonths = tier && tier.maxMonths > 0 ? tier.maxMonths : basePoint + additionalMonths;
  const baseSentence = Math.min(basePoint + additionalMonths, maxMonths);

  return {
    months: baseSentence,
    explanation: additionalMonths > 0
      ? `基准刑：在量刑起点基础上增加${additionalMonths}个月，确定为${monthsToDescription(baseSentence)}`
      : `基准刑：${monthsToDescription(baseSentence)}`,
  };
}

// 验证输入字段
export function validateInputs(
  crime: Crime,
  details: Record<string, number | string>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of crime.inputFields) {
    if (!field.required) continue;
    const val = details[field.key];
    if (val === undefined || val === null || val === '') {
      errors.push(`请填写"${field.label}"`);
    }
    if (field.type === 'number' && val !== undefined && val !== '' && isNaN(Number(val))) {
      errors.push(`"${field.label}"必须为数字`);
    }
  }

  return { valid: errors.length === 0, errors };
}

// 主计算函数
export function calculateSentencing(
  crime: Crime,
  details: Record<string, number | string>,
  circumstanceIds: string[],
  province?: string
): SentencingResult {
  const explanation: string[] = [];

  // Step 1: 确定量刑档次（接入省级细则）
  const tierLevel = determineTier(crime, details, province);
  const selectedTier = crime.sentencingTiers.find((t) => t.level === tierLevel) || crime.sentencingTiers[0];
  explanation.push(`一、确定量刑档次：${selectedTier.condition}，适用${selectedTier.range}`);
  if (province) {
    const rule = getProvincialRule(province, crime.id);
    if (rule?.amountThresholds) {
      explanation.push(`  （适用${province}地区数额标准）`);
    }
  }

  // Step 2: 确定量刑起点
  const { months: basePoint, explanation: bpExplanation } = calculateBasePoint(crime, tierLevel);
  explanation.push(`二、${bpExplanation}`);

  // Step 3: 确定基准刑
  const { months: baseSentence, explanation: bsExplanation } = calculateBaseSentence(
    crime, tierLevel, basePoint, details, province
  );
  explanation.push(`三、${bsExplanation}`);

  // Step 4: 根据量刑情节调节基准刑
  const adjustments: SentencingResult['adjustments'] = [];
  let adjustedSentence = baseSentence;
  let hasExemption = false;

  explanation.push('四、量刑情节调节：');

  // 分类处理情节
  const selectedCircumstances = circumstanceIds
    .map(getCircumstanceById)
    .filter((c): c is SentencingCircumstance => c !== undefined);

  if (selectedCircumstances.length === 0) {
    explanation.push('  （无量刑情节）');
  }

  // 先处理免除情节
  const exemptCircumstances = selectedCircumstances.filter((c) => c.effect === '免除');
  if (exemptCircumstances.length > 0) {
    hasExemption = true;
    for (const c of exemptCircumstances) {
      explanation.push(`  - ${c.name}（${c.legalBasis}）：免除处罚`);
      adjustments.push({ circumstance: c, adjustmentMonths: -adjustedSentence, ratio: 1.0 });
    }
  }

  if (!hasExemption) {
    // 处理减轻情节（可以降至法定最低刑以下）
    const mitigatingCircumstances = selectedCircumstances.filter((c) => c.effect === '减轻');
    for (const c of mitigatingCircumstances) {
      const avgRatio = (c.adjustmentRange[0] + c.adjustmentRange[1]) / 2;
      const adjustMonths = Math.round(adjustedSentence * avgRatio);
      adjustedSentence -= adjustMonths;
      explanation.push(`  - ${c.name}（${c.legalBasis}）：减少${(avgRatio * 100).toFixed(0)}%，减少${adjustMonths}个月`);
      adjustments.push({ circumstance: c, adjustmentMonths: -adjustMonths, ratio: avgRatio });
    }

    // 处理从轻情节
    const lighterCircumstances = selectedCircumstances.filter((c) => c.effect === '从轻');
    for (const c of lighterCircumstances) {
      const avgRatio = (c.adjustmentRange[0] + c.adjustmentRange[1]) / 2;
      const adjustMonths = Math.round(adjustedSentence * avgRatio);
      adjustedSentence -= adjustMonths;
      explanation.push(`  - ${c.name}（${c.legalBasis}）：减少${(avgRatio * 100).toFixed(0)}%，减少${adjustMonths}个月`);
      adjustments.push({ circumstance: c, adjustmentMonths: -adjustMonths, ratio: avgRatio });
    }

    // 处理从重情节 - [BUG FIX] 改为基于 adjustedSentence 计算，而非 baseSentence
    const heavierCircumstances = selectedCircumstances.filter((c) => c.effect === '从重');
    for (const c of heavierCircumstances) {
      const avgRatio = (c.adjustmentRange[0] + c.adjustmentRange[1]) / 2;
      const adjustMonths = Math.round(adjustedSentence * avgRatio);
      adjustedSentence += adjustMonths;
      explanation.push(`  - ${c.name}（${c.legalBasis}）：增加${(avgRatio * 100).toFixed(0)}%，增加${adjustMonths}个月`);
      adjustments.push({ circumstance: c, adjustmentMonths: adjustMonths, ratio: avgRatio });
    }

    // 处理加重情节
    const aggravatingCircumstances = selectedCircumstances.filter((c) => c.effect === '加重');
    for (const c of aggravatingCircumstances) {
      const avgRatio = (c.adjustmentRange[0] + c.adjustmentRange[1]) / 2;
      const adjustMonths = Math.round(adjustedSentence * avgRatio);
      adjustedSentence += adjustMonths;
      explanation.push(`  - ${c.name}（${c.legalBasis}）：增加${(avgRatio * 100).toFixed(0)}%，增加${adjustMonths}个月`);
      adjustments.push({ circumstance: c, adjustmentMonths: adjustMonths, ratio: avgRatio });
    }
  }

  // 确保刑期不低于1个月（拘役最低刑期）
  const finalSentence = hasExemption ? 0 : Math.max(1, adjustedSentence);

  // [IMPROVED] 计算刑期范围：受档次上下限约束，而非简单 ±20%
  let rangeMin: number;
  let rangeMax: number;

  if (hasExemption) {
    rangeMin = 0;
    rangeMax = 0;
  } else {
    const rawMin = Math.round(finalSentence * 0.85);
    const rawMax = Math.round(finalSentence * 1.15);

    // 减轻处罚情节可以突破档次下限
    const hasMitigation = selectedCircumstances.some((c) => c.effect === '减轻');
    const tierMin = hasMitigation ? 1 : selectedTier.minMonths;
    const tierMax = selectedTier.maxMonths > 0 ? selectedTier.maxMonths : rawMax;

    rangeMin = Math.max(tierMin, rawMin);
    rangeMax = hasMitigation ? rawMax : Math.min(tierMax, rawMax);

    // 确保 min <= suggested <= max
    rangeMin = Math.min(rangeMin, finalSentence);
    rangeMax = Math.max(rangeMax, finalSentence);
  }

  explanation.push(`五、宣告刑：建议刑期 ${monthsToDescription(finalSentence)}（参考范围 ${monthsToDescription(rangeMin)} 至 ${monthsToDescription(rangeMax)}）`);

  return {
    crime,
    selectedTier,
    basePoint,
    baseSentence,
    adjustments,
    finalRange: { min: rangeMin, max: rangeMax },
    suggestedSentence: finalSentence,
    explanation,
  };
}
