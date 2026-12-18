export interface Catalyst {
  id: string;
  name: string;
  formula: string;
  type: string;
  concentrationBasis: string;
  modelCoefficient: number;
  evidenceLevel: string;
  principle: string;
  assumptions: string;
  source: string;
}

const solution = "水溶液名目質量百分比（w/w%）；高濃度不代表可溶或可操作";
const illustrativeSaltAssumptions =
  "係數僅供本網站示意，未經定量校準；實際反應受離子形態、酸鹼值、配位物及濃度等條件影響，不代表普遍催化能力排名。";

export const catalysts: Catalyst[] = [
  {
    id: "ki",
    name: "碘化鉀",
    formula: "KI",
    type: "碘離子催化代表",
    concentrationBasis: solution,
    modelCoefficient: 1,
    evidenceLevel: "已知機制；係數未校準",
    principle: "碘離子可參與過氧化氫分解路徑。",
    assumptions:
      "係數 1 僅作為本模型的動畫回歸基準，受溫度、酸鹼值及配方影響，不是實驗測得的反應常數。",
    source: "RSC Education：Elephant’s toothpaste 示範原理；非本模型常數來源",
  },
  {
    id: "mno2",
    name: "二氧化錳",
    formula: "MnO₂",
    type: "異相固體催化",
    concentrationBasis: "固體懸浮液名目質量百分比（w/w%）",
    modelCoefficient: 2,
    evidenceLevel: "已知機制；係數未校準",
    principle: "二氧化錳表面可促進過氧化氫分解，模型不假設它溶於水。",
    assumptions:
      "名目百分比表示懸浮混合物的質量比例；粒徑、表面積及表面狀態會影響活性，係數 2 僅為未校準的示意設定。",
    source: "一般化學：過氧化氫異相分解原理；未採用實測常數",
  },
  {
    id: "yeast",
    name: "酵母（含過氧化氫酶）",
    formula: "酵母懸浮液",
    type: "酵素懸浮液",
    concentrationBasis: "酵母懸浮液名目質量百分比（w/w%）",
    modelCoefficient: 0.75,
    evidenceLevel: "已知酵素機制；活性未校準",
    principle: "酵母中的過氧化氫酶可促進過氧化氫分解。",
    assumptions:
      "名目百分比不代表酵素活性；酵母種類、酵素含量、溫度與失活狀態均會改變結果，係數僅供示意。",
    source: "過氧化氫酶分解原理；未採用實測活性",
  },
  ...(
    [
      ["fecl2", "氯化亞鐵", "FeCl₂", "亞鐵鹽", 0.45],
      ["fecl3", "氯化鐵", "FeCl₃", "三價鐵鹽", 3],
      ["feso4", "硫酸亞鐵", "FeSO₄", "亞鐵鹽", 0.45],
      ["fe2so43", "硫酸鐵", "Fe₂(SO₄)₃", "三價鐵鹽", 0.45],
      ["cuso4", "硫酸銅", "CuSO₄", "銅鹽", 0.45],
    ] as const
  ).map(([id, name, formula, type, modelCoefficient]) => ({
    id,
    name,
    formula,
    type,
    concentrationBasis: solution,
    modelCoefficient,
    evidenceLevel: "條件相依；示意係數未校準",
    principle:
      "金屬離子可能參與或改變過氧化氫的氧化還原分解路徑；影響依離子及溶液條件而異。",
    assumptions: illustrativeSaltAssumptions,
    source: "金屬離子／Fenton 類反應概念；無定量校準",
  })),
  ...(
    [
      ["mgso4", "硫酸鎂", "MgSO₄"],
      ["nacl", "氯化鈉", "NaCl"],
    ] as const
  ).map(([id, name, formula]) => ({
    id,
    name,
    formula,
    type: "比較物質",
    concentrationBasis: solution,
    modelCoefficient: 0.025,
    evidenceLevel: "示意對照；尚未校準",
    principle:
      "作為比較物質，溶液中的離子環境可能帶來間接影響；模型保留微弱示意作用。",
    assumptions:
      "此設定不表示該物質在所有條件下都是催化劑，也不表示其在所有條件下都沒有影響。",
    source: "未建立可量化的催化模型；非實驗資料",
  })),
];

export const catalystById = (id: string) =>
  catalysts.find((c) => c.id === id) ?? catalysts[0];

