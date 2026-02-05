import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { FortuneType } from '../types';
import { useFortuneStore } from '../hooks/useFortuneStore';
import { aiService } from '../services/aiService';
import { generateUUID, getTodayDateString } from '../utils/helpers';

export function PrayerAnimation() {
  const { type, cardId } = useParams<{ type: FortuneType; cardId: string }>();
  const navigate = useNavigate();
  const { cards, saveDrawRecord } = useFortuneStore();
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (!type || !cardId) {
      navigate('/');
      return;
    }

    const selectedCard = cards.find((c) => c.id === parseInt(cardId));
    if (!selectedCard) {
      navigate('/');
      return;
    }

    // 倒计时
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev === 1) {
          clearInterval(timer);
          // 生成AI建议并保存记录
          generateRecordAndNavigate(selectedCard);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [type, cardId, cards, navigate]);

  const generateRecordAndNavigate = async (card: typeof cards[0]) => {
    // 异步生成AI建议
    const aiAdvicePromise = aiService.generateAdvice({
      cardName: card.name,
      level: card.level,
      poem: card.poem.text,
      interpretation: card.interpretation,
    });

    // 创建记录
    const record = {
      id: generateUUID(),
      date: getTodayDateString(),
      type: type!,
      cardId: card.id,
      cardName: card.name,
      level: card.level,
      timestamp: Date.now(),
    };

    // 等待AI建议
    try {
      const aiAdvice = await aiAdvicePromise;
      saveDrawRecord({ ...record, aiAdvice });
    } catch {
      saveDrawRecord(record);
    }

    // 跳转到结果页
    navigate(`/result/${type}/${card.id}`);
  };

  return (
    <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="text-center">
        {/* 卡牌动画 */}
        <motion.div
          initial={{ scale: 0.5, rotateY: 0 }}
          animate={{
            scale: [0.5, 1.2, 1],
            rotateY: [0, 180, 360],
          }}
          transition={{
            duration: 3,
            times: [0, 0.5, 1],
          }}
          className="w-40 h-56 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl mb-8 mx-auto card-shadow-hover"
        >
          <div className="w-full h-full flex items-center justify-center text-white text-4xl font-bold">
            {cardId}
          </div>
        </motion.div>

        {/* 文案 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-white text-xl mb-4"
        >
          ⏳ 诚心祈祷，运势即将揭晓...
        </motion.p>

        {/* 倒计时 */}
        <motion.div
          key={countdown}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-fortune-gold to-fortune-amber"
        >
          {countdown}
        </motion.div>
      </div>
    </div>
  );
}
