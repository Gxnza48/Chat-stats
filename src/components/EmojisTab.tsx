import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { EmojiStats } from '../utils/analytics';

interface EmojisTabProps {
  emojiStats: EmojiStats[];
}

export default function EmojisTab({ emojiStats }: EmojisTabProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl"
      >
        <h3 className="text-xl font-semibold text-white mb-6">Top Emojis</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={emojiStats}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="emoji"
              stroke="#9ca3af"
              style={{ fontSize: '24px' }}
              interval={0}
            />
            <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(0, 0, 0, 0.9)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                color: 'white',
              }}
              labelStyle={{ fontSize: '32px' }}
            />
            <Bar dataKey="count" fill="rgb(7,94,84)" radius={[8, 8, 0, 0]} name="Count" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl"
      >
        <h3 className="text-xl font-semibold text-white mb-6">Emoji Gallery</h3>
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-4">
          {emojiStats.map((emoji, index) => (
            <motion.div
              key={`${emoji.emoji}-${index}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.03 }}
              whileHover={{ scale: 1.2, rotate: 10 }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center aspect-square cursor-default hover:bg-white/10 transition-all"
            >
              <span className="text-4xl mb-2">{emoji.emoji}</span>
              <span className="text-[rgb(7,94,84)] font-bold text-lg">{emoji.count}</span>
            </motion.div>
          ))}
        </div>

        {emojiStats.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No emojis found in this chat</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
