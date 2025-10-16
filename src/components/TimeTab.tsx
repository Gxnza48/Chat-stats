import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { DayStats, HourStats } from '../utils/analytics';

interface TimeTabProps {
  dayStats: DayStats[];
  hourStats: HourStats[];
}

export default function TimeTab({ dayStats, hourStats }: TimeTabProps) {
  const topDays = [...dayStats].sort((a, b) => b.count - a.count).slice(0, 10);

  const hourLabels = hourStats.map((h) => ({
    ...h,
    hourLabel: `${h.hour.toString().padStart(2, '0')}:00`,
  }));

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
        <h3 className="text-xl font-semibold text-white mb-6">Messages Over Time</h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={dayStats}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="date"
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
              tickFormatter={(value) => {
                const date = new Date(value);
                return `${date.getMonth() + 1}/${date.getDate()}`;
              }}
            />
            <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(0, 0, 0, 0.9)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                color: 'white',
              }}
              labelFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString();
              }}
            />
            <Legend wrapperStyle={{ color: '#9ca3af' }} />
            <Line
              type="monotone"
              dataKey="count"
              stroke="rgb(7,94,84)"
              strokeWidth={2}
              dot={{ fill: 'rgb(7,94,84)', r: 3 }}
              activeDot={{ r: 6 }}
              name="Messages"
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Activity by Hour</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hourLabels}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="hourLabel" stroke="#9ca3af" style={{ fontSize: '11px' }} />
              <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0, 0, 0, 0.9)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  color: 'white',
                }}
              />
              <Bar dataKey="count" fill="rgb(7,94,84)" radius={[8, 8, 0, 0]} name="Messages" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Top Active Days</h3>
          <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar">
            {topDays.map((day, index) => {
              const date = new Date(day.date);
              return (
                <motion.div
                  key={day.date}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[rgb(7,94,84)] font-bold text-lg">#{index + 1}</span>
                    <div>
                      <p className="text-white font-medium">{date.toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[rgb(7,94,84)] font-bold text-lg">{day.count}</p>
                    <p className="text-gray-500 text-xs">messages</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
