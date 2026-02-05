import type { FortuneLevel, AIAdviceParams } from '../types';

export class AIService {
  private API_KEY = import.meta.env.VITE_OPENAI_API_KEY || '';

  /**
   * 生成AI建议
   */
  async generateAdvice(params: AIAdviceParams): Promise<string[]> {
    // 如果没有配置API密钥，直接使用降级方案
    if (!this.API_KEY) {
      return this.getFallbackAdvice(params.level);
    }

    const prompt = `
你是一位温暖的运势解读师，擅长给职场人士提供实用建议。

今天用户抽到了"${params.level}"签"${params.cardName}"。
签文：${params.poem}
运势解析：${params.interpretation}

请生成4条简短的今日建议（每条10-15字），要求：
1. 积极向上，适合职场人士（如"主动沟通"、"把握机会"）
2. 实用性强，可执行（避免"保持好心情"这种空洞建议）
3. 语气温暖，不说教
4. 符合${params.level}的调性（大吉要积极进取，小凶要谨慎务实）

输出格式（只返回JSON数组，不要其他文字）：
["建议1", "建议2", "建议3", "建议4"]
`;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // 5秒超时

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.8,
          max_tokens: 200,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      const content = data.choices[0].message.content;
      const advice = JSON.parse(content);

      if (Array.isArray(advice) && advice.length === 4) {
        return advice;
      }

      throw new Error('Invalid response format');
    } catch (error) {
      console.warn('AI service failed, using fallback:', error);
      return this.getFallbackAdvice(params.level);
    }
  }

  /**
   * 降级方案：预设建议
   */
  private getFallbackAdvice(level: FortuneLevel): string[] {
    const adviceMap: Record<FortuneLevel, string[]> = {
      '大吉': [
        '抓住机会主动行动',
        '实现你的计划目标',
        '大胆表达你的想法',
        '相信自己的判断力',
      ],
      '中吉': [
        '保持稳健推进工作',
        '积极沟通化解误会',
        '善待他人收获人缘',
        '坚持努力终有回报',
      ],
      '小吉': [
        '细水长流稳步前行',
        '关注细节避免疏漏',
        '保持耐心等待时机',
        '小步快跑持续进步',
      ],
      '平': [
        '保持平常心态',
        '专注手头的工作',
        '避免盲目决策',
        '静待更好的时机',
      ],
      '小凶': [
        '谨慎决策多思考',
        '避免冲动行事',
        '保持低调行事',
        '调整心态待转机',
      ],
    };

    return adviceMap[level] || adviceMap['平'];
  }

  /**
   * 生成多组建议供随机选择
   */
  getFallbackAdviceVariant(level: FortuneLevel): string[] {
    const variants: Record<FortuneLevel, string[][]> = {
      '大吉': [
        ['抓住机会主动行动', '实现你的计划目标', '大胆表达你的想法', '相信自己的判断力'],
        ['全力以赴争取目标', '主动出击抢占先机', '展现自己的才华', '积极社交拓展人脉'],
        ['把握机会快速行动', '勇敢追求你的梦想', '自信表达你的观点', '主动承担重要任务'],
      ],
      '中吉': [
        ['保持稳健推进工作', '积极沟通化解误会', '善待他人收获人缘', '坚持努力终有回报'],
        ['稳扎稳打向前推进', '保持沟通增进理解', '友善待人建立信任', '持续努力必有收获'],
      ],
      '小吉': [
        ['细水长流稳步前行', '关注细节避免疏漏', '保持耐心等待时机', '小步快跑持续进步'],
        ['脚踏实地稳健前行', '注意细节确保质量', '耐心等待恰当时机', '稳步推进不急不躁'],
      ],
      '平': [
        ['保持平常心态', '专注手头的工作', '避免盲目决策', '静待更好的时机'],
        ['平和心态面对一切', '专注当下的任务', '不要冒险行事', '等待合适的机会'],
      ],
      '小凶': [
        ['谨慎决策多思考', '避免冲动行事', '保持低调行事', '调整心态待转机'],
        ['三思而后行动', '避免冲突和争执', '保持谦逊低调', '调整策略度过难关'],
      ],
    };

    const options = variants[level] || variants['平'];
    const randomIndex = Math.floor(Math.random() * options.length);
    return options[randomIndex];
  }
}

export const aiService = new AIService();
