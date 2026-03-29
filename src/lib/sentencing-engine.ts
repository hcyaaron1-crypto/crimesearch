import { Crime, SentencingCircumstance, SentencingResult, monthsToDescription } from './types';
import { getCircumstanceById } from '@/data/circumstances';

/**
 * 量刑计算引擎
 * 遵循最高人民法院《关于常见犯罪的量刑指导意见》
 *
 * 计算步骤：
 * 1. 确定量刑起点
 * 2. 确定基准刑
 * 3. 根据量刑情节调节基准刑
 * 4. 综合考虑确定宣告刑范围
 */

// 根据犯罪事实确定量刑档次
function determineTier(crime: Crime, details: Record<string, number | string>): number {
  const amount = Number(details.amount) || 0;
  const injuryLevel = details.injuryLevel as string;
  const result = details.result as string;
  const escaped = details.escaped as string;
  const aggravating = details.aggravating as string;
  const bac = Number(details.bac) || 0;
  const weight = Number(details.weight) || 0;
  const severity = details.severity as string;
  const purpose = details.purpose as string;
  const deathCount = Number(details.deathCount) || 0;
  const illegalIncome = Number(details.illegalIncome) || 0;

  switch (crime.id) {
    case 'theft':
      if (amount >= 500000) return 3;
      if (amount >= 60000) return 2;
      return 1;

    case 'fraud':
      if (amount >= 500000) return 3;
      if (amount >= 60000) return 2;
      return 1;

    case 'intentional-injury':
      if (injuryLevel === 'death' || (injuryLevel === 'serious1' && details.method === 'cruel')) return 3;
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
      if (amount >= 3000000) return 3;
      if (amount >= 200000) return 2;
      return 1;

    case 'embezzlement':
      if (amount >= 3000000) return 3;
      if (amount >= 200000) return 2;
      return 1;

    case 'misappropriation':
      if (amount >= 5000000 || (purpose === 'illegal' && amount >= 2000000)) return 2;
      return 1;

    case 'illegal-business':
      if (illegalIncome >= 500000) return 2;
      return 1;

    case 'embezzlement-occupation':
      if (amount >= 15000000) return 3;
      if (amount >= 1000000) return 2;
      return 1;

    case 'contract-fraud':
      if (amount >= 2000000) return 3;
      if (amount >= 200000) return 2;
      return 1;

    default:
      return 1;
  }
}

// 计算量刑起点
function calculateBasePoint(crime: Crime, tierLevel: number, details: Record<string, number | string>): { months: number; explanation: string } {
  const rule = crime.basePointRules.find((r) => r.tierId === tierLevel);
  if (!rule) {
    return { months: crime.sentencingTiers[0].minMonths, explanation: '使用默认量刑起点' };
  }
  return { months: rule.startMonths, explanation: `量刑起点：${rule.description}，确定为${monthsToDescription(rule.startMonths)}` };
}

// 计算基准刑（在量刑起点基础上根据犯罪数额等增加）
function calculateBaseSentence(
  crime: Crime,
  tierLevel: number,
  basePoint: number,
  details: Record<string, number | string>
): { months: number; explanation: string } {
  const rule = crime.basePointRules.find((r) => r.tierId === tierLevel);
  if (!rule || !rule.increasePerUnit) {
    return { months: basePoint, explanation: `基准刑与量刑起点相同：${monthsToDescription(basePoint)}` };
  }

  let additionalMonths = 0;
  const amount = Number(details.amount) || 0;
  const weight = Number(details.weight) || 0;
  const bac = Number(details.bac) || 0;
  const times = Number(details.times) || 1;
  const illegalIncome = Number(details.illegalIncome) || 0;

  switch (crime.id) {
    case 'theft':
      if (tierLevel === 1) additionalMonths = Math.floor(Math.max(0, amount - 3000) / 1500) * rule.increasePerUnit;
      else if (tierLevel === 2) additionalMonths = Math.floor(Math.max(0, amount - 60000) / 10000) * rule.increasePerUnit;
      else additionalMonths = Math.floor(Math.max(0, amount - 500000) / 10000) * rule.increasePerUnit;
      break;

    case 'fraud':
      if (tierLevel === 1) additionalMonths = Math.floor(Math.max(0, amount - 5000) / 2000) * rule.increasePerUnit;
      else if (tierLevel === 2) additionalMonths = Math.floor(Math.max(0, amount - 60000) / 10000) * rule.increasePerUnit;
      else additionalMonths = Math.floor(Math.max(0, amount - 500000) / 10000) * rule.increasePerUnit;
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
      if (tierLevel === 1) additionalMonths = Math.floor(Math.max(0, amount - 30000) / 10000) * rule.increasePerUnit;
      else if (tierLevel === 2) additionalMonths = Math.floor(Math.max(0, amount - 200000) / 50000) * rule.increasePerUnit;
      else additionalMonths = Math.floor(Math.max(0, amount - 3000000) / 500000) * rule.increasePerUnit;
      break;

    case 'misappropriation':
      additionalMonths = Math.floor(Math.max(0, amount - 50000) / 50000) * rule.increasePerUnit;
      break;

    case 'embezzlement-occupation':
      if (tierLevel === 1) additionalMonths = Math.floor(Math.max(0, amount - 60000) / 30000) * rule.increasePerUnit;
      else if (tierLevel === 2) additionalMonths = Math.floor(Math.max(0, amount - 1000000) / 100000) * rule.increasePerUnit;
      else additionalMonths = Math.floor(Math.max(0, amount - 15000000) / 500000) * rule.increasePerUnit;
      break;

    case 'contract-fraud':
      if (tierLevel === 1) additionalMonths = Math.floor(Math.max(0, amount - 20000) / 3500) * rule.increasePerUnit;
      else if (tierLevel === 2) additionalMonths = Math.floor(Math.max(0, amount - 200000) / 50000) * rule.increasePerUnit;
      else additionalMonths = Math.floor(Math.max(0, amount - 2000000) / 200000) * rule.increasePerUnit;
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

// 主计算函数
export function calculateSentencing(
  crime: Crime,
  details: Record<string, number | string>,
  circumstanceIds: string[]
): SentencingResult {
  const explanation: string[] = [];

  // Step 1: 确定量刑档次
  const tierLevel = determineTier(crime, details);
  const selectedTier = crime.sentencingTiers.find((t) => t.level === tierLevel) || crime.sentencingTiers[0];
  explanation.push(`一、确定量刑档次：${selectedTier.condition}，适用${selectedTier.range}`);

  // Step 2: 确定量刑起点
  const { months: basePoint, explanation: bpExplanation } = calculateBasePoint(crime, tierLevel, details);
  explanation.push(`二、${bpExplanation}`);

  // Step 3: 确定基准刑
  const { months: baseSentence, explanation: bsExplanation } = calculateBaseSentence(crime, tierLevel, basePoint, details);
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
      explanation.push(`  - ${c.name}（${c.legalBasis}）：减少${avgRatio * 100}%，减少${adjustMonths}个月`);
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

    // 处理从重情节
    const heavierCircumstances = selectedCircumstances.filter((c) => c.effect === '从重');
    for (const c of heavierCircumstances) {
      const avgRatio = (c.adjustmentRange[0] + c.adjustmentRange[1]) / 2;
      const adjustMonths = Math.round(baseSentence * avgRatio); // 从重基于基准刑计算
      adjustedSentence += adjustMonths;
      explanation.push(`  - ${c.name}（${c.legalBasis}）：增加${(avgRatio * 100).toFixed(0)}%，增加${adjustMonths}个月`);
      adjustments.push({ circumstance: c, adjustmentMonths: adjustMonths, ratio: avgRatio });
    }

    // 处理加重情节
    const aggravatingCircumstances = selectedCircumstances.filter((c) => c.effect === '加重');
    for (const c of aggravatingCircumstances) {
      const avgRatio = (c.adjustmentRange[0] + c.adjustmentRange[1]) / 2;
      const adjustMonths = Math.round(baseSentence * avgRatio);
      adjustedSentence += adjustMonths;
      explanation.push(`  - ${c.name}（${c.legalBasis}）：增加${(avgRatio * 100).toFixed(0)}%，增加${adjustMonths}个月`);
      adjustments.push({ circumstance: c, adjustmentMonths: adjustMonths, ratio: avgRatio });
    }
  }

  // 确保刑期不低于1个月（拘役最低刑期）
  const finalSentence = hasExemption ? 0 : Math.max(1, adjustedSentence);

  // 计算刑期范围（±20%浮动）
  const rangeMin = hasExemption ? 0 : Math.max(1, Math.round(finalSentence * 0.8));
  const rangeMax = hasExemption ? 0 : Math.round(finalSentence * 1.2);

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
