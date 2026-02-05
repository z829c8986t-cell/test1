import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { FortuneType } from '../types';
import { useFortuneStore } from '../hooks/useFortuneStore';
import { motion } from 'framer-motion';

export function DrawPage() {
  const { type } = useParams<{ type: FortuneType }>();
  const navigate = useNavigate();
  const { cards } = useFortuneStore();
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null);

  if (!type) {
    navigate('/');
    return null;
  }

  const handleCardClick = (cardId: number) => {
    setSelectedCardId(cardId);
    setTimeout(() => {
      // URL使用点击的卡片ID，但内容会在ResultPage中随机选择
      navigate(`/prayer/${type}/${cardId}`);
    }, 300);
  };

  const today = new Date();
  const dateStr = `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日星期${
    ['日', '一', '二', '三', '四', '五', '六'][today.getDay()]
  }`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* 标题区域 */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-4xl">🔮</span>
            <h1 className="text-4xl font-bold text-white">今日运势抽签</h1>
            <span className="text-4xl">🔮</span>
          </div>
          <p className="text-white/90 text-lg mb-2">静心选择一个号码，探寻今日运势</p>
          <p className="text-white/70 text-sm">{dateStr}</p>
        </div>

        {/* 卡牌网格 */}
        <div className="grid grid-cols-9 gap-3 mb-8">
          {cards.map((card) => (
            <motion.button
              key={card.id}
              whileHover={{ scale: 1.1, y: -8 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCardClick(card.id)}
              className={`
                aspect-square bg-gradient-to-br from-pink-400 to-rose-400
                rounded-2xl flex items-center justify-center
                cursor-pointer shadow-lg hover:shadow-2xl
                transition-all duration-200
                ${selectedCardId === card.id ? 'ring-4 ring-white' : ''}
              `}
            >
              <span className="text-3xl font-bold text-white drop-shadow-lg">
                {card.id}
              </span>
            </motion.button>
          ))}
        </div>

        {/* 底部提示 */}
        <div className="text-center">
          <p className="text-white/80 text-sm flex items-center justify-center gap-2">
            <span>👆</span>
            <span>闭上眼睛，深呼吸</span>
          </p>
        </div>
      </div>
    </div>
  );
}
