import { create } from 'zustand';
import type { Card, DrawRecord, FortuneType } from '../types';
import { storage } from '../services/storage';
import cardsData from '../data/cards.json';

interface FortuneStore {
  // 状态
  cards: Card[];
  selectedType: FortuneType | null;
  selectedCard: Card | null;
  currentRecord: DrawRecord | null;
  isLoading: boolean;

  // Actions
  setSelectedType: (type: FortuneType) => void;
  setSelectedCard: (card: Card | null) => void;
  setCurrentRecord: (record: DrawRecord | null) => void;
  setLoading: (loading: boolean) => void;

  // 检查是否已抽过
  hasDrawnToday: (type: FortuneType) => boolean;

  // 获取今日记录
  getTodayRecord: (type: FortuneType) => DrawRecord | null;

  // 保存记录
  saveDrawRecord: (record: DrawRecord) => void;

  // 初始化
  initialize: () => void;
}

export const useFortuneStore = create<FortuneStore>((set) => ({
  // 初始状态
  cards: cardsData.cards as Card[],
  selectedType: null,
  selectedCard: null,
  currentRecord: null,
  isLoading: false,

  // Actions
  setSelectedType: (type) => set({ selectedType: type }),

  setSelectedCard: (card) => set({ selectedCard: card }),

  setCurrentRecord: (record) => set({ currentRecord: record }),

  setLoading: (loading) => set({ isLoading: loading }),

  hasDrawnToday: (type) => {
    return storage.hasDrawnToday(type);
  },

  getTodayRecord: (type) => {
    return storage.getTodayRecord(type);
  },

  saveDrawRecord: (record) => {
    storage.saveRecord(record);
    set({ currentRecord: record });
  },

  initialize: () => {
    // 清理旧记录
    storage.cleanOldRecords();
  },
}));
