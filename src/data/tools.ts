export interface ITool {
  /** 工具名称 */
  name: string;
  /** 一句话说明 */
  desc: string;
  /** 应用地址，一般是某个 GitHub Pages 站点 */
  url: string;
  /** 分类标签，可不填 */
  tags?: string[];
}

export const tools: ITool[] = [
  {
    name: "清一色听牌挑战",
    desc: "挑战从复杂的清一色手牌中，快速发现听什么牌",
    url: "https://makaron131.github.io/chinitsu-tenpai-challenge",
  },
  {
    name: "牌效率工具",
    desc: "根据手牌分析牌效率",
    url: "https://makaron131.github.io/mahjong-efficiency-practice",
  },
  {
    name: "舰队锁船编排",
    desc: "按活动贴条把船拖进框里，规划舰队 Collection 的锁船分配",
    url: "https://makaron131.github.io/kancolle-ship-arrangement",
  },
];
