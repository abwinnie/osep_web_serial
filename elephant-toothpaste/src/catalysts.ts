export interface Catalyst {
  id: string;
  name: string;
  formula: string;
  type: string;
  concentrationBasis: string;
  strength: 1 | 2 | 3;
  evidenceLevel: string;
  notes: string;
  source: string;
}
const solution = "水溶液名目質量百分比（w/w%）；高濃度不代表可溶或可操作";
export const catalysts: Catalyst[] = [
  {
    id: "ki",
    name: "碘化鉀",
    formula: "KI",
    type: "碘離子催化代表",
    concentrationBasis: solution,
    strength: 3,
    evidenceLevel: "已知機制；係數未校準",
    notes: "碘離子參與過氧化氫分解循環；受溫度、酸鹼度及配方影響。",
    source:
      "RSC Education：Elephant’s toothpaste（示範原理）；非本模型常數來源",
  },
  {
    id: "mno2",
    name: "二氧化錳",
    formula: "MnO₂",
    type: "異相固體催化",
    concentrationBasis: "固體懸浮液名目質量百分比（w/w%）",
    strength: 2,
    evidenceLevel: "已知機制；係數未校準",
    notes: "不假設溶於水；表面積、粒徑及表面狀態影響活性。",
    source: "一般化學：過氧化氫異相分解原理；未採用實測常數",
  },
  {
    id: "fecl3",
    name: "氯化鐵",
    formula: "FeCl₃",
    type: "三價鐵鹽",
    concentrationBasis: solution,
    strength: 1,
    evidenceLevel: "條件相依；示意係數",
    notes:
      "金屬離子及氧化還原路徑受酸鹼度、配位與物種影響；強度設定僅用於教學情境，不構成排名。",
    source: "金屬離子／Fenton 類反應概念；無定量校準",
  },
];
export const catalystById = (id: string) =>
  catalysts.find((c) => c.id === id) ?? catalysts[0];
