export const defaultConfig = {
  name: 'Assembly line A', horizon: 28800, arrivalInterval: 24, target: 800, speed: 60,
  stations: [
    { id: 'ST01', name: '정밀 가공', seconds: 22, capacity: 4, transfer: 4 },
    { id: 'ST02', name: '부품 조립', seconds: 36, capacity: 3, transfer: 5 },
    { id: 'ST03', name: '품질 검사', seconds: 26, capacity: 3, transfer: 4 },
    { id: 'ST04', name: '포장 · 출하', seconds: 20, capacity: 4, transfer: 3 }
  ]
};
export function validateConfig(c) {
  const number = (n, min, max) => Number.isFinite(n) && n >= min && n <= max;
  if (!c || typeof c.name !== 'string' || c.name.length > 80 || !number(c.horizon, 60, 86400) || !number(c.arrivalInterval, 1, 3600) || !number(c.target, 1, 100000) || !Number.isInteger(c.target) || !number(c.speed, 1, 600)) throw new Error('실행 시간·투입 간격·목표·배속 범위를 확인하세요.');
  if (!Array.isArray(c.stations) || c.stations.length !== 4) throw new Error('현재 모델은 4개 직렬 공정을 지원합니다.');
  if (new Set(c.stations.map(s => s.id)).size !== 4) throw new Error('설비 ID는 고유해야 합니다.');
  c.stations.forEach(s => { if (!/^ST0[1-4]$/.test(s.id) || typeof s.name !== 'string' || s.name.length > 40 || !number(s.seconds, 1, 3600) || !Number.isInteger(s.capacity) || !number(s.capacity, 1, 100) || !number(s.transfer, 0, 600)) throw new Error('공정시간 1~3600초, 버퍼 1~100개, 이송시간 0~600초를 입력하세요.'); });
  return structuredClone(c);
}
