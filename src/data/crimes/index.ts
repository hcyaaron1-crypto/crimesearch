import { Crime, CrimeCategory } from '@/lib/types';
import { theft } from './theft';
import { fraud } from './fraud';
import { intentionalInjury } from './intentional-injury';
import { intentionalHomicide } from './intentional-homicide';
import { robbery } from './robbery';
import { trafficAccident } from './traffic-accident';
import { dangerousDriving } from './dangerous-driving';
import { drugTrafficking } from './drug-trafficking';
import { drugPossession } from './drug-possession';
import { bribery } from './bribery';
import { embezzlement } from './embezzlement';
import { misappropriation } from './misappropriation';
import { illegalBusiness } from './illegal-business';
import { embezzlementOccupation } from './embezzlement-occupation';
import { contractFraud } from './contract-fraud';

export const allCrimes: Crime[] = [
  theft,
  fraud,
  intentionalInjury,
  intentionalHomicide,
  robbery,
  trafficAccident,
  dangerousDriving,
  drugTrafficking,
  drugPossession,
  bribery,
  embezzlement,
  misappropriation,
  illegalBusiness,
  embezzlementOccupation,
  contractFraud,
];

export const crimeCategories: { category: CrimeCategory; crimes: Crime[] }[] = (() => {
  const map = new Map<CrimeCategory, Crime[]>();
  for (const crime of allCrimes) {
    const list = map.get(crime.category) || [];
    list.push(crime);
    map.set(crime.category, list);
  }
  const categoryOrder: CrimeCategory[] = [
    '危害国家安全罪',
    '危害公共安全罪',
    '破坏社会主义市场经济秩序罪',
    '侵犯公民人身权利、民主权利罪',
    '侵犯财产罪',
    '妨害社会管理秩序罪',
    '危害国防利益罪',
    '贪污贿赂罪',
    '渎职罪',
    '军人违反职责罪',
  ];
  return categoryOrder
    .filter((cat) => map.has(cat))
    .map((category) => ({ category, crimes: map.get(category)! }));
})();

export function getCrimeById(id: string): Crime | undefined {
  return allCrimes.find((c) => c.id === id);
}

export function searchCrimes(keyword: string): Crime[] {
  const kw = keyword.trim().toLowerCase();
  if (!kw) return allCrimes;
  return allCrimes.filter(
    (c) =>
      c.name.includes(kw) ||
      c.lawSource.includes(kw) ||
      c.description.includes(kw) ||
      c.category.includes(kw)
  );
}
