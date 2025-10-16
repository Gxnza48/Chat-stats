import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, BarChart3, Clock, Type, SmilePlus } from 'lucide-react';
import { toPng } from 'html-to-image';
import FileUpload from './components/FileUpload';
import OverviewTab from './components/OverviewTab';
import TimeTab from './components/TimeTab';
import WordsTab from './components/WordsTab';
import EmojisTab from './components/EmojisTab';
import { parseWhatsAppChat, Message } from './utils/parser';
import {
  computeMessagesBySender,
  computeMessagesByDay,
  computeMessagesByHour,
  computeTopWords,
  computeTopEmojis,
  SenderStats,
  DayStats,
  HourStats,
  WordStats,
  EmojiStats,
} from './utils/analytics';

type Tab = 'overview' | 'time' | 'words' | 'emojis';

interface AnalyticsData {
  messages: Message[];
  senderStats: SenderStats[];
  dayStats: DayStats[];
  hourStats: HourStats[];
  wordStats: WordStats[];
  emojiStats: EmojiStats[];
  filename: string;
}

function App() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [isLoading, setIsLoading] = useState(false);

  const handleFileLoad = (content: string, filename: string) => {
    setIsLoading(true);

    setTimeout(() => {
      try {
        const messages = parseWhatsAppChat(content);

        if (messages.length === 0) {
          alert('No messages found. Please ensure the file is a valid WhatsApp chat export.');
          setIsLoading(false);
          return;
        }

        const analyticsData: AnalyticsData = {
          messages,
          senderStats: computeMessagesBySender(messages),
          dayStats: computeMessagesByDay(messages),
          hourStats: computeMessagesByHour(messages),
          wordStats: computeTopWords(messages),
          emojiStats: computeTopEmojis(messages),
          filename,
        };

        setData(analyticsData);
        setIsLoading(false);
      } catch (error) {
        console.error('Error parsing file:', error);
        alert('Error parsing the file. Please ensure it is a valid WhatsApp chat export.');
        setIsLoading(false);
      }
    }, 500);
  };

  const handleExport = async () => {
    const element = document.getElementById('dashboard-content');
    if (!element) return;

    try {
      const dataUrl = await toPng(element, {
        quality: 1,
        pixelRatio: 2,
        backgroundColor: '#000000',
      });

      const link = document.createElement('a');
      link.download = `chatstats-${activeTab}-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Error exporting image:', error);
      alert('Failed to export image. Please try again.');
    }
  };

  const handleReset = () => {
    setData(null);
    setActiveTab('overview');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-[rgb(7,94,84)] border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-white text-lg">Analyzing your chat...</p>
        </motion.div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-black">
        <FileUpload onFileLoad={handleFileLoad} />
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'time', label: 'Time', icon: <Clock className="w-4 h-4" /> },
    { id: 'words', label: 'Words', icon: <Type className="w-4 h-4" /> },
    { id: 'emojis', label: 'Emojis', icon: <SmilePlus className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold text-[rgb(7,94,84)] mb-2">
                ChatStats
              </h1>
              <p className="text-gray-400 text-sm">{data.filename}</p>
            </div>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleExport}
                className="px-4 py-2 bg-[rgb(7,94,84)] text-white font-medium rounded-xl flex items-center gap-2 shadow-lg hover:bg-[rgb(9,116,104)] transition-all"
              >
                <Download className="w-4 h-4" />
                Export
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleReset}
                className="px-4 py-2 backdrop-blur-xl bg-white/10 border border-white/20 text-white font-medium rounded-xl hover:bg-white/20 transition-all"
              >
                New Chat
              </motion.button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-xl font-medium flex items-center gap-2 transition-all ${
                  activeTab === tab.id
                    ? 'bg-[rgb(7,94,84)] text-white shadow-lg'
                    : 'backdrop-blur-xl bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10'
                }`}
              >
                {tab.icon}
                {tab.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div id="dashboard-content">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <OverviewTab
                key="overview"
                messages={data.messages}
                senderStats={data.senderStats}
              />
            )}
            {activeTab === 'time' && (
              <TimeTab
                key="time"
                dayStats={data.dayStats}
                hourStats={data.hourStats}
              />
            )}
            {activeTab === 'words' && (
              <WordsTab key="words" wordStats={data.wordStats} />
            )}
            {activeTab === 'emojis' && (
              <EmojisTab key="emojis" emojiStats={data.emojiStats} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default App;
