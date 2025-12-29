import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Calculator } from 'lucide-react';
import IntroAnimation from './components/IntroAnimation';
import InputForm from './components/InputForm';
import ResultCard from './components/ResultCard';

interface ChartData {
  n: string;
  iterative: number;
  recursive: number;
}

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [isWasmReady, setIsWasmReady] = useState(false);
  const wasmInstance = useRef<WebAssembly.Instance | null>(null);
  
  const [result, setResult] = useState<{iter: number, rec: number} | null>(null);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadWasm = async () => {
      try {
        const response = await fetch('/algo.wasm');
        const buffer = await response.arrayBuffer();
        const wasm = await WebAssembly.instantiate(buffer);
        wasmInstance.current = wasm.instance;
        setIsWasmReady(true);
      } catch (err) {
      }
    };
    loadWasm();
  }, []);

  const handleRun = (baseStr: string, expStr: string) => {
    if (!isWasmReady || !wasmInstance.current) return;
    setLoading(true);

    setTimeout(() => {
        const base = BigInt(baseStr);
        const exp = BigInt(expStr);
        const exports = wasmInstance.current.exports as any;
        const LOOP_COUNT = 1000000; 

        const startIter = performance.now();
        for(let i=0; i<LOOP_COUNT; i++) exports.powerIterative(base, exp);
        const endIter = performance.now();
        const avgIter = (endIter - startIter);

        const startRec = performance.now();
        for(let i=0; i<LOOP_COUNT; i++) exports.powerRecursive(base, exp);
        const endRec = performance.now();
        const avgRec = (endRec - startRec);

        setResult({ iter: avgIter, rec: avgRec });

        const points: ChartData[] = [];
        const multipliers = [1, 5, 10, 20, 50]; 

        multipliers.forEach(m => {
            const simExp = exp * BigInt(m);
            const t1 = performance.now();
            for(let k=0; k<100000; k++) exports.powerIterative(base, simExp);
            const iterTime = performance.now() - t1;

            const t2 = performance.now();
            for(let k=0; k<100000; k++) exports.powerRecursive(base, simExp);
            const recTime = performance.now() - t2;

            points.push({ n: simExp.toString(), iterative: iterTime, recursive: recTime });
        });
        
        setChartData(points);
        setLoading(false);
    }, 500); 
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20 overflow-x-hidden">
      {showIntro && <IntroAnimation onComplete={() => setShowIntro(false)} />}

      {!showIntro && (
        <>
          <motion.header 
            initial={{ y: -100 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 100 }}
            className="bg-slate-900 text-white py-6 shadow-lg sticky top-0 z-40"
          >
            <div className="container mx-auto px-4 flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-500/30">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">AlgoBenchmark</h1>
                <p className="text-slate-400 text-sm">Analisis Kompleksitas Divide & Conquer</p>
              </div>
            </div>
          </motion.header>

          <main className="container mx-auto px-4 mt-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 space-y-6">
                <InputForm onRun={handleRun} isLoading={loading} />
              </div>

              <div className="lg:col-span-8 space-y-6">
                {result ? (
                  <ResultCard 
                    iterativeTime={result.iter} 
                    recursiveTime={result.rec} 
                    chartData={chartData} 
                  />
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                    className="h-64 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl text-slate-400 bg-slate-50/50"
                  >
                    <Calculator className="w-12 h-12 mb-2 opacity-50" />
                    <p>Siap melakukan benchmarking.</p>
                  </motion.div>
                )}
              </div>
            </div>
          </main>
        </>
      )}
    </div>
  );
}

export default App;