// 运势等级
export type FortuneLevel = '大吉' | '中吉' | '小吉' | '平' | '小凶';

// 运势类型
export type FortuneType =
  | 'comprehensive' // 综合运势
  | 'career' // 事业运势
  | 'wealth' // 财运
  | 'love' // 感情运势
  | 'health' // 健康运势
  | 'study' // 学业运势
  | 'social'; // 人际运势

// 卡牌数据结构
export interface Card {
  id: number;
  name: string;
  level: FortuneLevel;
  levelScore: number; // 1-5星评分
  poem: {
    text: string;
    author?: string;
  };
  interpretation: string; // 运势解析
  metadata: {
    luckyColors: string[]; // 幸运色
    luckyNumbers: number[]; // 幸运数字
    luckyDirection: string; // 幸运方位
    suitable: string; // 宜
    avoid: string; // 忌
  };
  fortuneScores: {
    career: number; // 事业运势 1-5星
    wealth: number; // 财运 1-5星
    love: number; // 感情运势 1-5星
    health: number; // 健康运势 1-5星
    study: number; // 学业运势 1-5星
    social: number; // 人际运势 1-5星
  };
  aiPromptTemplate?: string; // AI提示模板
}

// 抽签记录
export interface DrawRecord {
  id: string; // 唯一ID
  date: string; // 日期 YYYY-MM-DD
  type: FortuneType; // 运势类型
  cardId: number; // 卡牌ID
  cardName: string; // 卡牌名称
  level: FortuneLevel; // 运势等级
  timestamp: number; // 时间戳（毫秒）
  aiAdvice?: string[]; // AI建议
}

// 运势类型配置
export interface FortuneTypeConfig {
  type: FortuneType;
  name: string;
  icon: string;
  description: string;
}

// AI建议生成参数
export interface AIAdviceParams {
  cardName: string;
  level: FortuneLevel;
  poem: string;
  interpretation: string;
}
