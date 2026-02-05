import type { DrawRecord } from '../types';

const STORAGE_KEY = 'fortune_draw_records';

export class StorageManager {
  /**
   * 检查今天是否已抽过某类型
   */
  hasDrawnToday(type: string): boolean {
    const today = new Date().toISOString().split('T')[0];
    const records = this.getRecords();
    return records.some((r) => r.date === today && r.type === type);
  }

  /**
   * 获取今日某类型的抽签结果
   */
  getTodayRecord(type: string): DrawRecord | null {
    const today = new Date().toISOString().split('T')[0];
    const records = this.getRecords();
    return records.find((r) => r.date === today && r.type === type) || null;
  }

  /**
   * 保存抽签记录
   */
  saveRecord(record: DrawRecord): void {
    const records = this.getRecords();
    records.push(record);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (error) {
      console.error('Failed to save record:', error);
    }
  }

  /**
   * 获取所有记录
   */
  getRecords(): DrawRecord[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to get records:', error);
      return [];
    }
  }

  /**
   * 清理7天前的记录
   */
  cleanOldRecords(): void {
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const records = this.getRecords().filter((r) => r.timestamp > sevenDaysAgo);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (error) {
      console.error('Failed to clean old records:', error);
    }
  }

  /**
   * 获取过去N天的记录
   */
  getRecentRecords(days: number = 7): DrawRecord[] {
    const nDaysAgo = Date.now() - days * 24 * 60 * 60 * 1000;
    return this.getRecords()
      .filter((r) => r.timestamp > nDaysAgo)
      .sort((a, b) => b.timestamp - a.timestamp);
  }
}

export const storage = new StorageManager();
