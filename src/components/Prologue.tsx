import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';

export default function Prologue() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSigned, setIsSigned] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [showSealed, setShowSealed] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);

  // 캔버스 초기화 및 리사이즈 처리
  useEffect(() => {
    if (isModalOpen && canvasRef.current) {
      const canvas = canvasRef.current;
      // CSS 크기에 맞춰 실제 캔버스 해상도 설정
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#3a0d0d'; // 핏빛 잉크색
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    }
  }, [isModalOpen]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    isDrawing.current = true;
    draw(e);
  };

  const stopDrawing = () => {
    isDrawing.current = false;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.beginPath(); // 다음 선과 이어지지 않게 패스 초기화
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
    
    if (!hasDrawn) setHasDrawn(true);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    setHasDrawn(false);
  };

  const handleSignComplete = () => {
    if (!hasDrawn) return;
    setShowSealed(true);
    
    // 1.5초 후 모달 닫기 및 상태 업데이트
    setTimeout(() => {
      setIsModalOpen(false);
      setIsSigned(true);
      setShowSealed(false);
    }, 2000);
  };

  return (
    <section className="relative py-32 px-4 sm:px-6 lg:px-8 bg-swamp-900/95 border-t border-gold-500/10 min-h-screen flex items-center">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="p-12 md:p-24 border border-gold-500/30 rounded-3xl bg-swamp-800/80 backdrop-blur-xl relative overflow-hidden"
        >
          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-gold-500/50 rounded-tl-3xl"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold-500/50 rounded-br-3xl"></div>
          
          <h2 className="font-display text-5xl sm:text-7xl text-gold-500 mb-12 tracking-tight">The Ledger</h2>
          
          <div className="space-y-8 font-serif text-lg sm:text-xl text-parchment-dark leading-relaxed italic">
            <p>
              도시에서 감당할 수 없는 사건에 휘말려 도망치듯 이곳으로 흘러들어온 당신.
            </p>
            <p>
              마을의 실세인 베어드의 도움으로 베어드 저택의 3층 다락방에 살게 되었지만,
            </p>
            <p>
              정신을 차려보니 입주비와 정착금 명목으로 거액의 채무가 장부에 적혀 있습니다.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-16"
          >
            <div className="inline-block border border-blood-800/50 bg-blood-900/20 px-12 py-6 rounded-xl">
              <p className="font-sans text-sm tracking-[0.3em] text-gold-500 uppercase mb-2">현재 채무액</p>
              <p className="font-mono text-5xl sm:text-6xl text-blood-800 font-bold tracking-tighter text-glow">
                $ 50,000.00
              </p>
            </div>
          </motion.div>

          <motion.button
            whileHover={!isSigned ? { scale: 1.05 } : {}}
            whileTap={!isSigned ? { scale: 0.95 } : {}}
            onClick={() => !isSigned && setIsModalOpen(true)}
            disabled={isSigned}
            className={`mt-16 px-12 py-4 font-sans uppercase tracking-widest text-sm transition-all duration-500 rounded-full border ${
              isSigned 
                ? 'bg-blood-900/40 border-blood-800 text-blood-500 cursor-not-allowed' 
                : 'bg-gold-500/10 border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-swamp-900'
            }`}
          >
            {isSigned ? '계약이 성립되었습니다' : '장부에 서명하기'}
          </motion.button>
        </motion.div>
      </div>

      {/* Signature Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-swamp-900/90 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-[#e8e0d5] rounded-lg shadow-2xl overflow-hidden text-swamp-900"
            >
              {/* 노이즈 텍스처 오버레이 (양피지 느낌) */}
              <div className="absolute inset-0 opacity-40 mix-blend-multiply pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/old-wall.png")' }}></div>
              
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-swamp-900/50 hover:text-swamp-900 transition-colors z-10"
              >
                <X size={24} />
              </button>

              <div className="p-8 sm:p-10 relative z-10">
                <h3 className="font-display text-3xl mb-6 text-center border-b border-swamp-900/20 pb-4">채무 상환 계약서</h3>
                
                <div className="font-serif text-lg leading-relaxed mb-8 text-swamp-800">
                  <p className="mb-4">
                    본인은 상기 명시된 채무액 <strong className="text-blood-800">$50,000.00</strong>을 확인하였으며, 
                    사이프러스 섬의 규율에 따라 본인의 육체와 노동으로 이를 상환할 것을 동의합니다.
                  </p>
                  <p className="text-sm italic text-swamp-900/70">
                    * 본 서명 이후, 채무자는 베어드 헌터 및 섬의 채권 대행자들의 정당한 자산으로 귀속됩니다.
                  </p>
                </div>

                <div className="mb-6">
                  <p className="font-sans text-xs tracking-widest uppercase text-swamp-900/50 mb-2">서명란 (Sign Below)</p>
                  <div className="relative">
                    <canvas
                      ref={canvasRef}
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseOut={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                      className="w-full h-40 border-2 border-swamp-900/20 rounded bg-[#f2ebd9] cursor-crosshair"
                      style={{ touchAction: 'none' }} // 모바일 터치 스크롤 방지
                    />
                    {/* 서명 유도 가이드라인 */}
                    <div className="absolute bottom-8 left-8 right-8 border-b border-swamp-900/20 border-dashed pointer-events-none"></div>
                    <span className="absolute bottom-2 right-4 font-display text-2xl text-swamp-900/10 pointer-events-none select-none">X</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <button
                    onClick={clearCanvas}
                    className="text-sm font-sans uppercase tracking-wider text-swamp-900/50 hover:text-swamp-900 transition-colors underline underline-offset-4"
                  >
                    다시 쓰기
                  </button>
                  <button
                    onClick={handleSignComplete}
                    disabled={!hasDrawn}
                    className={`px-8 py-3 font-sans uppercase tracking-widest text-sm transition-all duration-300 ${
                      hasDrawn 
                        ? 'bg-blood-900 text-[#e8e0d5] hover:bg-blood-800 shadow-lg' 
                        : 'bg-swamp-900/10 text-swamp-900/40 cursor-not-allowed'
                    }`}
                  >
                    동의 및 서명
                  </button>
                </div>
              </div>

              {/* 계약 완료 시 나타나는 핏빛 도장 연출 */}
              <AnimatePresence>
                {showSealed && (
                  <motion.div
                    initial={{ opacity: 0, scale: 2, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: -5 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", damping: 12, stiffness: 200 }}
                    className="absolute inset-0 z-20 flex items-center justify-center bg-[#e8e0d5]/80 backdrop-blur-sm pointer-events-none"
                  >
                    <div className="border-4 border-blood-800 text-blood-800 p-6 rounded-lg transform -rotate-12">
                      <h2 className="font-display text-5xl font-bold tracking-tighter uppercase opacity-90">
                        Property of<br/>Baird Hunter
                      </h2>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
