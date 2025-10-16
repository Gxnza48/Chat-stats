import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { WordStats } from '../utils/analytics';

interface WordsTabProps {
  wordStats: WordStats[];
}

export default function WordsTab({ wordStats }: WordsTabProps) {
  const maxCount = Math.max(...wordStats.map((w) => w.count));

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
        <h3 className="text-xl font-semibold text-white mb-6">Top Words</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={wordStats} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis type="number" stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <YAxis
              dataKey="word"
              type="category"
              width={100}
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(0, 0, 0, 0.9)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                color: 'white',
              }}
            />
            <Bar dataKey="count" fill="rgb(7,94,84)" radius={[0, 8, 8, 0]} name="Count" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl"
      >
        <h3 className="text-xl font-semibold text-white mb-6">Word Cloud</h3>
        <div className="flex flex-wrap gap-3 justify-center items-center p-8 min-h-[300px]">
          {wordStats.map((word, index) => {
            const size = (word.count / maxCount) * 50 + 14;
            const colors = [
              'text-[rgb(7,94,84)]',
              'text-[rgb(10,130,116)]',
              'text-[rgb(13,166,148)]',
              'text-[rgb(16,202,180)]',
              'text-[rgb(19,238,212)]',
              'text-[rgb(22,255,244)]',
            ];

            return (
              <motion.span
                key={word.word}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.03 }}
                whileHover={{ scale: 1.2 }}
                className={`font-bold ${colors[index % colors.length]} cursor-default`}
                style={{ fontSize: `${size}px` }}
                title={`${word.word}: ${word.count} times`}
              >
                {word.word}
              </motion.span>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
