import type { FortuneType } from '../types';

/**
 * 获取今日日期字符串 YYYY-MM-DD
 */
export function getTodayDateString(): string {
  return new Date().toISOString().split('T')[0];
}

/**
 * 格式化日期显示
 */
export function formatDateDisplay(dateStr: string): string {
  const date = new Date(dateStr);
  const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekDay = weekDays[date.getDay()];

  return `${year}年${month}月${day}日 ${weekDay}`;
}

/**
 * 运势类型配置
 */
export const fortuneTypeConfigs: Record<
  FortuneType,
  { name: string; icon: string; description: string }
> = {
  comprehensive: {
    name: '综合运势',
    icon: '🌟',
    description: '今日整体运势',
  },
  career: {
    name: '事业运势',
    icon: '💼',
    description: '工作与事业',
  },
  wealth: {
    name: '财运',
    icon: '💰',
    description: '财富与收入',
  },
  love: {
    name: '感情运势',
    icon: '❤️',
    description: '爱情与情感',
  },
  health: {
    name: '健康运势',
    icon: '🏥',
    description: '身体健康',
  },
  study: {
    name: '学业运势',
    icon: '📚',
    description: '学习与成长',
  },
  social: {
    name: '人际运势',
    icon: '👥',
    description: '人际关系',
  },
};

/**
 * 获取运势等级对应的渐变色
 */
export function getFortuneLevelGradient(level: string): string {
  const gradients: Record<string, string> = {
    '大吉': 'from-fortune-pink to-fortune-orange',
    '中吉': 'from-fortune-purple to-fortune-blue',
    '小吉': 'from-fortune-gold to-fortune-amber',
    '平': 'from-gray-400 to-gray-500',
    '小凶': 'from-red-500 to-gray-400',
  };
  return gradients[level] || gradients['平'];
}

/**
 * 生成UUID
 */
export function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
