import type { Card, FortuneType } from '../types';

export class CardPicker {
  /**
   * 基于日期和类型生成哈希值
   * 保证同一天同一类型结果一致
   */
  private hashSeed(date: string, type: FortuneType): number {
    const seed = `${date}-${type}`;
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash << 5) - hash + seed.charCodeAt(i);
      hash |= 0; // 转32位整数
    }
    return Math.abs(hash);
  }

  /**
   * 基于哈希值选择卡牌
   * 同一天同一类型结果固定
   */
  pickCard(cards: Card[], date: string, type: FortuneType): Card {
    const hash = this.hashSeed(date, type);
    const index = hash % cards.length;
    return cards[index];
  }

  /**
   * 用户手动选择的随机（点击卡牌）
   * 这个版本真正随机，不基于日期
   */
  pickCardRandom(cards: Card[]): Card {
    const index = Math.floor(Math.random() * cards.length);
    return cards[index];
  }

  /**
   * 根据卡牌ID获取卡牌
   */
  getCardById(cards: Card[], id: number): Card | undefined {
    return cards.find((card) => card.id === id);
  }
}

export const cardPicker = new CardPicker();
