import { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, RefreshCw, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { FortuneType } from '../types';
import { useFortuneStore } from '../hooks/useFortuneStore';
import { getFortuneLevelGradient } from '../utils/helpers';

type FortuneScoreKey = 'career' | 'wealth' | 'love' | 'health' | 'study' | 'social';

export function ResultPage() {
  const { type, cardId } = useParams<{ type: FortuneType; cardId: string }>();
  const navigate = useNavigate();
  const { cards, getTodayRecord } = useFortuneStore();
  const [selectedFortune, setSelectedFortune] = useState<FortuneScoreKey | null>(null);

  if (!type || !cardId) {
    navigate('/');
    return null;
  }

  // 显示的卡片ID（用户点击的号码）
  const displayCardId = parseInt(cardId);

  // 随机选择实际显示的内容（每次进入页面时随机选一次）
  const contentCard = useMemo(() => {
    const randomIndex = Math.floor(Math.random() * cards.length);
    return cards[randomIndex];
  }, [cards]);

  const record = getTodayRecord(type);

  if (!contentCard) {
    navigate('/');
    return null;
  }

  const handleRedraw = () => {
    navigate(`/draw/${type}`);
  };

  const getFortuneAnalysis = (fortuneKey: FortuneScoreKey, score: number): string => {
    const analyses: Record<FortuneScoreKey, Record<number, string>> = {
      career: {
        5: '事业运势极佳！这是你大展身手的绝佳时机，领导对你的工作表现十分认可，升职加薪的机会就在眼前。建议把握机遇，主动承担重要项目，展现你的能力和担当。与同事保持良好合作，你的努力将得到丰厚回报。',
        4: '事业运势良好，工作进展顺利。你的努力正在被看见，虽然可能还需要一些时间积累，但前景光明。建议继续保持专注和积极的态度，适当提升专业技能，为未来的发展打好基础。',
        3: '事业运势平稳，整体状态尚可。工作中可能会遇到一些小挑战，但都在可控范围内。建议脚踏实地做好本职工作，不要急于求成，稳扎稳打才能走得更远。保持学习的心态，提升自己的竞争力。',
        2: '事业运势略显低迷，工作中可能会遇到一些阻力或挫折。不必过于焦虑，这只是暂时的困境。建议调整工作策略，多向前辈请教，避免独自硬撑。保持耐心和韧性，困难终将过去。',
        1: '事业运势欠佳，工作压力较大。可能会面临一些棘手的问题或人际摩擦。建议低调行事，避免冲突，专注于完成手头任务。这段时间适合反思和调整，而非冒进。保持冷静，等待时机转好。',
      },
      wealth: {
        5: '财运亨通！正财和偏财运都极佳，可能会有意外之财或投资收益。适合进行稳健的理财规划，但也要注意不可贪心冒进。建议将收入合理分配，既要享受生活，也要为未来储蓄。这段时间的财务决策都会有不错的回报。',
        4: '财运不错，收入稳定且有小幅增长。可能会有奖金、提成或其他额外收入。建议抓住赚钱机会，同时注意理性消费。可以考虑一些低风险的投资，为财富增值创造条件。',
        3: '财运平稳，收支基本平衡。虽然没有大额收入，但也不会有太大的经济压力。建议保持理性消费，避免冲动购物。可以开始规划储蓄计划，为未来打好基础。',
        2: '财运略显紧张，可能会有一些意外支出。建议节省开支，避免不必要的消费和高风险投资。这段时间适合守财而非求财，保持财务稳定最为重要。',
        1: '财运欠佳，需要格外注意财务安全。可能会面临较大的经济压力或突发支出。建议严格控制开支，避免借贷和投资。这段时间要谨慎理财，防止财务危机。',
      },
      love: {
        5: '感情运势极佳！单身者有很大机会遇到心仪对象，脱单的可能性很高。恋爱中的人感情升温，关系更加稳定甜蜜，可能会有进一步发展。已婚者夫妻和睦，感情深厚。建议珍惜眼前人，用心经营感情，幸福就在身边。',
        4: '感情运势良好，情感生活充实愉快。单身者桃花运不错，多参加社交活动会有收获。恋爱中的人感情稳定，双方相互理解支持。建议主动表达爱意，增进彼此的感情。',
        3: '感情运势平稳，整体状态尚可。感情生活没有太大波澜，但也缺少一些激情。建议多花时间陪伴伴侣，为感情注入新鲜感。单身者不要着急，缘分会在合适的时候出现。',
        2: '感情运势略显波折，可能会有一些摩擦或误会。建议多沟通，避免冷战，耐心倾听对方的想法。单身者不适合匆忙开始新恋情，需要更多时间了解对方。',
        1: '感情运势欠佳，可能会面临较大的感情危机。无论是争吵、冷战还是第三者插足，都需要冷静处理。建议反思感情中的问题，真诚沟通，避免冲动决定。给彼此一些空间和时间。',
      },
      health: {
        5: '健康运势极佳！身体状态很好，精力充沛，免疫力强。这是锻炼身体和养成良好生活习惯的好时机。建议保持规律作息，均衡饮食，适当运动，让身体保持最佳状态。身心愉悦会带来更好的生活质量。',
        4: '健康运势良好，身体状态不错。偶尔可能有小疲劳或不适，但无大碍。建议保持良好的生活习惯，注意劳逸结合，定期体检。适当运动和放松有助于提升身心健康。',
        3: '健康运势平稳，整体还算健康。可能会有一些小毛病或亚健康状态，需要适当调理。建议注意休息，避免过度劳累，饮食要规律健康。保持良好心态，压力不要太大。',
        2: '健康运势略显不佳，可能会感到疲倦或小病小痛。建议多休息，避免熬夜和过度劳累。饮食要清淡，避免生冷油腻。如有不适及时就医，不要拖延。注意身体信号，及时调整。',
        1: '健康运势欠佳，需要特别关注身体状况。可能会有较严重的身体不适或疾病。建议立即调整生活方式，减少工作压力，保证充足睡眠。必要时要及时就医检查，不可大意。身体是革命的本钱。',
      },
      study: {
        5: '学业运势极佳！思维敏捷，学习效率高，理解能力强。考试运也很好,容易取得优异成绩。建议把握这个黄金学习期，攻克难点，拓展知识面。保持专注和勤奋，你的努力会得到最好的回报。',
        4: '学业运势良好，学习状态不错。对新知识的接受和理解能力较强，学习进展顺利。建议保持学习热情，合理安排时间，劳逸结合。多与老师同学交流，取长补短。',
        3: '学业运势平稳，学习状态一般。可能会遇到一些学习上的困难，但通过努力可以克服。建议找到适合自己的学习方法，不要轻易放弃。坚持和耐心是成功的关键。',
        2: '学业运势略显吃力，学习可能会遇到瓶颈。注意力容易分散，效率不高。建议调整学习方法，多向他人请教，不要闭门造车。保持积极心态，相信自己能够进步。',
        1: '学业运势欠佳，学习压力较大。可能会面临考试不理想或理解困难等问题。建议放平心态，不要过度焦虑。寻求老师或学习伙伴的帮助，一起攻克难关。记住，困难是暂时的。',
      },
      social: {
        5: '人际运势极佳！人缘很好，容易获得他人的好感和帮助。这段时间适合拓展人脉，参加社交活动。无论是朋友还是同事,都会给予你支持。建议保持真诚和善良，你的魅力会吸引更多贵人。',
        4: '人际运势良好，社交生活丰富愉快。与朋友同事相处融洽，沟通顺畅。可能会结识一些新朋友或得到他人的帮助。建议主动参与社交活动，保持开放和友善的态度。',
        3: '人际运势平稳，社交状态一般。人际关系没有太大波动，但也缺少一些新鲜感。建议主动关心身边的人，增进友谊。保持真诚和善意，人际关系会逐渐改善。',
        2: '人际运势略显紧张，可能会有一些人际摩擦或误会。建议谨言慎行，避免与他人发生冲突。多倾听少抱怨，保持低调和谦逊。这段时间不适合寻求他人帮助。',
        1: '人际运势欠佳，社交方面可能会遇到较大困扰。可能面临人际冲突、被误解或小人作祟。建议保持距离，少管闲事，避免是非。专注于自己的事情，等待人际关系改善。',
      },
    };

    return analyses[fortuneKey][score] || '运势分析暂无数据。';
  };

  const levelGradient = getFortuneLevelGradient(contentCard.level);

  const fortuneItems = [
    { key: 'career' as FortuneScoreKey, icon: '💼', name: '事业运势' },
    { key: 'wealth' as FortuneScoreKey, icon: '💰', name: '财运' },
    { key: 'love' as FortuneScoreKey, icon: '❤️', name: '感情运势' },
    { key: 'health' as FortuneScoreKey, icon: '🏥', name: '健康运势' },
    { key: 'study' as FortuneScoreKey, icon: '📚', name: '学业运势' },
    { key: 'social' as FortuneScoreKey, icon: '👥', name: '人际运势' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 白色卡片容器 */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl shadow-2xl p-8"
        >
          {/* 返回按钮 */}
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-indigo-600 hover:text-indigo-800 mb-6"
          >
            <ArrowLeft className="w-5 h-5 mr-1" />
            返回
          </button>

          {/* 卡牌编号 */}
          <div className="text-center mb-6">
            <p className="text-gray-500 text-sm mb-2">第 {displayCardId} 签</p>
          </div>

          {/* 运势等级徽章 */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex justify-center mb-8"
          >
            <div
              className={`bg-gradient-to-r ${levelGradient} text-white px-10 py-4 rounded-full text-3xl font-bold shadow-lg`}
            >
              {contentCard.level}
            </div>
          </motion.div>

          {/* 签文区 */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
              <span className="mr-2">📜</span>
              签文
            </h3>
            <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-xl p-6 border-l-4 border-indigo-500">
              <p className="text-gray-800 leading-relaxed text-center">{contentCard.poem.text}</p>
            </div>
          </motion.div>

          {/* 运势解析 */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
              <span className="mr-2">✨</span>
              运势解析
            </h3>
            <p className="text-gray-700 leading-relaxed">{contentCard.interpretation}</p>
          </motion.div>

          {/* 今日建议 */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-6"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
              <span className="mr-2">💡</span>
              今日建议
            </h3>
            <div className="space-y-2">
              {(record?.aiAdvice || [
                '保持积极心态',
                '专注当下工作',
                '善待周围的人',
                '相信自己的选择',
              ]).map((advice, index) => (
                <div key={index} className="flex items-start">
                  <span className="text-green-500 mr-2 mt-1">✓</span>
                  <span className="text-gray-700">{advice}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 元数据卡片 */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 gap-3 mb-6"
          >
            <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl p-4">
              <div className="text-sm text-gray-600 mb-1">幸运色</div>
              <div className="font-semibold text-gray-800">{contentCard.metadata.luckyColors.join('、')}</div>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl p-4">
              <div className="text-sm text-gray-600 mb-1">幸运数字</div>
              <div className="font-semibold text-gray-800">{contentCard.metadata.luckyNumbers.slice(0, 3).join(', ')}</div>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl p-4">
              <div className="text-sm text-gray-600 mb-1">幸运方位</div>
              <div className="font-semibold text-gray-800">{contentCard.metadata.luckyDirection}</div>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl p-4">
              <div className="text-sm text-gray-600 mb-1">宜</div>
              <div className="font-semibold text-gray-800 text-sm">{contentCard.metadata.suitable}</div>
            </div>
          </motion.div>

          {/* 各项运势 */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-6"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
              <span className="mr-2">📊</span>
              各项运势
              <span className="ml-2 text-xs text-gray-500 font-normal">(点击查看详情)</span>
            </h3>
            <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-xl p-4">
              <div className="grid grid-cols-3 gap-4">
                {fortuneItems.map(({ key, icon, name }) => (
                  <button
                    key={key}
                    onClick={() => setSelectedFortune(key)}
                    className="bg-white rounded-xl p-3 text-center hover:shadow-lg hover:scale-105 transition-all cursor-pointer"
                  >
                    <div className="text-2xl mb-1">{icon}</div>
                    <div className="text-xs text-gray-600 mb-2">{name}</div>
                    <div className="flex justify-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => {
                        const score = Number(contentCard.fortuneScores[key]);
                        const isActive = i < score;
                        return (
                          <span
                            key={i}
                            className={isActive ? 'text-yellow-400 text-lg' : 'text-gray-300 text-lg'}
                          >
                            ★
                          </span>
                        );
                      })}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 注意事项 */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mb-8"
          >
            <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-xl p-4 border-l-4 border-orange-400">
              <h3 className="text-sm font-semibold text-orange-700 mb-2 flex items-center">
                ⚠️ 注意事项
              </h3>
              <p className="text-gray-700 text-sm">{contentCard.metadata.avoid}</p>
            </div>
          </motion.div>

          {/* 底部按钮 */}
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            onClick={handleRedraw}
            className="w-full py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-2xl font-semibold hover:opacity-90 flex items-center justify-center gap-2 shadow-lg"
          >
            <RefreshCw className="w-5 h-5" />
            重新抽签
          </motion.button>
        </motion.div>

        {/* 运势详情弹窗 */}
        <AnimatePresence>
          {selectedFortune && (
            <>
              {/* 背景遮罩 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedFortune(null)}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              />

              {/* 弹窗内容 */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-lg bg-white rounded-3xl shadow-2xl p-6 z-50"
              >
                {/* 关闭按钮 */}
                <button
                  onClick={() => setSelectedFortune(null)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* 标题 */}
                <div className="text-center mb-6">
                  <div className="text-4xl mb-3">
                    {fortuneItems.find((item) => item.key === selectedFortune)?.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {fortuneItems.find((item) => item.key === selectedFortune)?.name}
                  </h3>
                  <div className="flex justify-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={
                          i < contentCard.fortuneScores[selectedFortune]
                            ? 'text-yellow-400 text-2xl'
                            : 'text-gray-300 text-2xl'
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>

                {/* 详细分析 */}
                <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-2xl p-6 border-l-4 border-indigo-500">
                  <h4 className="text-sm font-semibold text-indigo-600 mb-3 flex items-center">
                    <span className="mr-2">📝</span>
                    详细分析
                  </h4>
                  <p className="text-gray-700 leading-relaxed text-sm">
                    {getFortuneAnalysis(selectedFortune, contentCard.fortuneScores[selectedFortune])}
                  </p>
                </div>

                {/* 关闭按钮 */}
                <button
                  onClick={() => setSelectedFortune(null)}
                  className="mt-6 w-full py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
                >
                  关闭
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
