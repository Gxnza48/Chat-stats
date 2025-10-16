import { motion } from 'framer-motion';
import { MessageSquare, Users, Calendar, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Message } from '../utils/parser';
import { SenderStats } from '../utils/analytics';

interface OverviewTabProps {
  messages: Message[];
  senderStats: SenderStats[];
}

const COLORS = ['rgb(7,94,84)', 'rgb(10,130,116)', 'rgb(13,166,148)', 'rgb(16,202,180)', 'rgb(19,238,212)', 'rgb(22,255,244)'];

export default function OverviewTab({ messages, senderStats }: OverviewTabProps) {
  const totalMessages = messages.length;
  const uniqueSenders = senderStats.length;
  const firstDate = messages[0]?.date;
  const lastDate = messages[messages.length - 1]?.date;
  const daysDiff = firstDate && lastDate
    ? Math.ceil((lastDate.getTime() - firstDate.getTime()) / (1000 * 60 * 60 * 24))
    : 0;
  const avgPerDay = daysDiff > 0 ? (totalMessages / daysDiff).toFixed(1) : 0;

  const pieData = senderStats.map(stat => ({
    name: stat.sender,
    value: stat.count,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<MessageSquare className="w-6 h-6" />}
          label="Total Messages"
          value={totalMessages.toLocaleString()}
          color="emerald"
        />
        <StatCard
          icon={<Users className="w-6 h-6" />}
          label="Participants"
          value={uniqueSenders.toString()}
          color="cyan"
        />
        <StatCard
          icon={<Calendar className="w-6 h-6" />}
          label="Days Active"
          value={daysDiff.toLocaleString()}
          color="purple"
        />
        <StatCard
          icon={<TrendingUp className="w-6 h-6" />}
          label="Avg. per Day"
          value={avgPerDay.toString()}
          color="pink"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Messages by Sender</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0, 0, 0, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: 'white',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Sender Rankings</h3>
          <div className="space-y-4">
            {senderStats.map((stat, index) => (
              <div key={stat.sender} className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-300 font-medium flex items-center gap-2">
                    <span className="text-[rgb(7,94,84)] font-bold">#{index + 1}</span>
                    {stat.sender}
                  </span>
                  <span className="text-gray-400">{stat.count.toLocaleString()}</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${stat.percentage}%` }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: 'emerald' | 'cyan' | 'purple' | 'pink';
}

function StatCard({ icon, label, value, color }: StatCardProps) {
  const colorClasses = {
    emerald: 'bg-[rgb(7,94,84)]',
    cyan: 'bg-[rgb(10,130,116)]',
    purple: 'bg-[rgb(13,166,148)]',
    pink: 'bg-[rgb(16,202,180)]',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl"
    >
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-xl ${colorClasses[color]} flex items-center justify-center shadow-lg`}>
          {icon}
        </div>
        <div>
          <p className="text-gray-400 text-sm">{label}</p>
          <p className="text-white text-2xl font-bold">{value}</p>
        </div>
      </div>
    </motion.div>
  );
}
