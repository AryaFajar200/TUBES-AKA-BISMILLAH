import React, { useState } from 'react';
import { Play, RotateCw, AlertTriangle, FlaskConical, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface InputFormProps {
  onRun: (base: string, exp: string) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onRun, isLoading }) => {
  const [base, setBase] = useState<string>('2');
  const [exp, setExp] = useState<string>('10'); 
  const [isBenchmarkMode, setIsBenchmarkMode] = useState(false);
  const [error, setError] = useState<string>('');

  const MAX_U64 = 18446744073709551615n;

  const validateAndRun = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!base || !exp) {
      setError('Input wajib diisi.');
      return;
    }

    try {
      const baseBig = BigInt(base);
      const expBig = BigInt(exp);

      if (baseBig < 0n || expBig < 0n) {
        setError('Gunakan bilangan positif.');
        return;
      }

      if (!isBenchmarkMode) {
        let prediction = 0n;
        try {
          prediction = baseBig ** expBig;
        } catch (err) {
          setError(`Input terlalu besar. Aktifkan Mode Stress Test.`);
          return;
        }

        if (prediction > MAX_U64) {
          setError(`Overflow Deteksi. Aktifkan Mode Stress Test.`);
          return;
        }
      } 

      onRun(base, exp);
      
    } catch (err) {
      setError('Input tidak valid.');
    }
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white p-6 rounded-xl shadow-sm border border-slate-200"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <span className="bg-blue-100 text-blue-600 p-1 rounded">1</span> Parameter
        </h2>
        
        <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-500 cursor-pointer" htmlFor="benchMode">
                Mode Stress Test
            </label>
            <button 
                id="benchMode"
                onClick={() => setIsBenchmarkMode(!isBenchmarkMode)}
                className={`relative w-10 h-5 rounded-full transition-colors ${isBenchmarkMode ? 'bg-amber-500' : 'bg-slate-300'}`}
            >
                <motion.div 
                    layout
                    className="w-3 h-3 bg-white rounded-full absolute top-1"
                    animate={{ left: isBenchmarkMode ? 22 : 4 }}
                />
            </button>
        </div>
      </div>
      
      <form onSubmit={validateAndRun} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Angka Basis</label>
          <input 
            type="number" 
            value={base} 
            onChange={(e) => { setBase(e.target.value); setError(''); }}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all font-mono"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Eksponen (Pangkat)</label>
          <input 
            type="number" 
            value={exp} 
            onChange={(e) => { setExp(e.target.value); setError(''); }}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all font-mono"
          />
        </div>

        <AnimatePresence mode='wait'>
            {isBenchmarkMode ? (
                <motion.div 
                    initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    key="bench-warning"
                    className="bg-amber-50 text-amber-800 p-3 rounded-lg text-xs flex gap-2 border border-amber-200"
                >
                    <FlaskConical className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>
                      <strong>Mode Stress Test:</strong> Validasi dimatikan untuk menguji batas CPU. 
                      Ini memungkinkan kita melihat bukti efisiensi kompleksitas <span className="font-mono font-bold bg-amber-100 px-1 rounded text-amber-900">O(log N)</span> pada input ekstrem.
                    </p>
                </motion.div>
            ) : (
                <motion.div 
                    initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    key="safe-info"
                    className="bg-blue-50 text-blue-800 p-3 rounded-lg text-xs flex gap-2 border border-blue-200"
                >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <p><strong>Mode Akurasi:</strong> Hasil dijamin 100% valid secara matematika (dibatasi kapasitas 64-bit).</p>
                </motion.div>
            )}
        </AnimatePresence>

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              className="bg-red-50 text-red-600 p-3 rounded-lg text-sm flex items-start gap-2 border border-red-200 overflow-hidden"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <p>{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}
          type="submit"
          disabled={isLoading}
          className={`w-full font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all ${
            isBenchmarkMode ? 'bg-amber-600 hover:bg-amber-700 text-white' : 'bg-slate-900 hover:bg-slate-800 text-white'
          }`}
        >
          {isLoading ? <RotateCw className="animate-spin" /> : <Play size={18} />}
          {isLoading ? 'Sedang Menghitung...' : 'Jalankan Benchmark'}
        </motion.button>
      </form>
    </motion.div>
  );
};

export default InputForm;