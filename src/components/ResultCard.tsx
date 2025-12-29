import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Clock, Activity, Info, TrendingUp } from 'lucide-react';
import ChartView from './ChartView'; 

interface ChartData {
  n: string;
  iterative: number;
  recursive: number;
}

interface ResultCardProps {
  iterativeTime: number;
  recursiveTime: number;
  chartData: ChartData[]; 
}

const ResultCard: React.FC<ResultCardProps> = ({ iterativeTime, recursiveTime, chartData }) => {
  const isIterativeFaster = iterativeTime <= recursiveTime;
  const formatAvg = (num: number) => (num / 1000000).toFixed(7);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.4 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col"
    >
      <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
        <span className="bg-blue-100 text-blue-600 p-1 rounded">2</span> Analisis Performa
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`p-4 rounded-lg border-2 flex flex-col justify-between ${isIterativeFaster ? 'border-green-500 bg-green-50' : 'border-slate-100 bg-slate-50'}`}>
          <div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-slate-700">Metode Iteratif</h3>
              {isIterativeFaster && <Zap className="text-green-600 fill-green-600" size={20} />}
            </div>
            
            <div className="mb-3">
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Total Time (Stress Test)</p>
              <p className="text-3xl font-mono font-bold text-slate-900 leading-none mb-2">
                {iterativeTime.toFixed(2)} <span className="text-lg text-slate-500 font-normal">ms</span>
              </p>
   
              <span className="bg-slate-200/50 text-slate-600 text-[10px] font-mono font-bold px-2 py-1 rounded border border-slate-300/50">
                Time Complexity: O(log N)
              </span>
            </div>
          </div>

          <div className="mt-2 pt-3 border-t border-slate-200/60">
             <p className="text-xs text-slate-500 flex items-center gap-1">
               <Activity size={12} /> Avg. Latency:
             </p>
             <p className="font-mono text-sm font-bold text-blue-600">
               {formatAvg(iterativeTime)} ms
             </p>
          </div>
        </div>

        <div className={`p-4 rounded-lg border-2 flex flex-col justify-between ${!isIterativeFaster ? 'border-green-500 bg-green-50' : 'border-slate-100 bg-slate-50'}`}>
          <div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-slate-700">Metode Rekursif</h3>
              {!isIterativeFaster && <Zap className="text-green-600 fill-green-600" size={20} />}
            </div>
            
            <div className="mb-3">
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Total Time (Stress Test)</p>
              <p className="text-3xl font-mono font-bold text-slate-900 leading-none mb-2">
                {recursiveTime.toFixed(2)} <span className="text-lg text-slate-500 font-normal">ms</span>
              </p>

              <span className="bg-slate-200/50 text-slate-600 text-[10px] font-mono font-bold px-2 py-1 rounded border border-slate-300/50">
                Time Complexity: O(log N)
              </span>
            </div>
          </div>

          <div className="mt-2 pt-3 border-t border-slate-200/60">
             <p className="text-xs text-slate-500 flex items-center gap-1">
               <Activity size={12} /> Avg. Latency:
             </p>
             <p className="font-mono text-sm font-bold text-blue-600">
               {formatAvg(recursiveTime)} ms
             </p>
          </div>
        </div>
      </div>
      
      <div className="mt-4 p-3 bg-slate-100 rounded-lg text-xs text-slate-600 flex items-start gap-2 border border-slate-200">
        <Info size={16} className="shrink-0 mt-0.5 text-blue-500" />
        <p>
          <strong>Catatan Metodologi:</strong> Pengujian dilakukan dengan beban <strong>1.000.000 iterasi</strong> sekaligus. Angka waktu di atas adalah akumulasi total untuk memastikan pengukuran yang presisi.
        </p>
      </div>

      <div className="mt-6 mb-0 pt-6 border-t border-slate-200">
         <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 text-xs text-blue-800 flex items-start gap-2 mb-2">
            <TrendingUp size={16} className="shrink-0 mt-0.5" />
            <div>
              <strong>Simulasi Skalabilitas Otomatis:</strong>
              <p className="mt-1 leading-relaxed">
                Grafik di bawah ini secara otomatis mensimulasikan input yang diperbesar (10x, 20x, hingga 50x lipat) untuk menguji stabilitas. 
                Garis yang cenderung <strong>mendatar/landai</strong> membuktikan algoritma ini sangat efisien (Logaritmik).
              </p>
            </div>
         </div>
      </div>

      <ChartView data={chartData} />

    </motion.div>
  );
};

export default ResultCard;