import { motion } from 'motion/react';

export default function World() {
  return (
    <section id="world" className="relative py-32 px-4 sm:px-6 lg:px-8 bg-swamp-900/80 backdrop-blur-sm border-t border-gold-500/10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <h2 className="font-display text-5xl sm:text-7xl text-gold-500 mb-6 tracking-tight">The Roaring Twenties</h2>
          <p className="font-sans text-sm tracking-[0.2em] text-parchment-dark uppercase">금주법의 시대, 1926년</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-display text-3xl text-parchment mb-4">지도에 없는 늪지대 마을</h3>
              <p className="font-serif text-lg text-parchment-dark leading-relaxed">
                미시시피주 깊숙한 곳, 가상의 '사이프러스 섬' (Cypress Isle). 덥고 습한 공기가 피부에 쩍쩍 달라붙고, 밤마다 안개가 자욱하게 깔리는 이곳은 본토의 법집행관들도 발을 들이기 꺼려 하는 고립된 무법지대입니다.
              </p>
            </div>
            
            <div>
              <h3 className="font-display text-3xl text-parchment mb-4">비공식 증류 거점</h3>
              <p className="font-serif text-lg text-parchment-dark leading-relaxed">
                금주법 시행 이후, 섬은 외부 단속이 닿지 않는 거대한 밀주 공장이 되었습니다. 늪지 깊숙한 곳에 숨겨진 증류 시설이 쉴 새 없이 돌아가며, 겉으로 보이는 풍성한 옥수수 농사는 모두 밀주 원료를 재배하기 위한 위장일 뿐입니다.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-gold-500/20 relative group">
              <div className="absolute inset-0 bg-swamp-900/40 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
              <img 
                src="https://picsum.photos/seed/swamp-mist/800/1066?blur=2" 
                alt="Foggy Swamp" 
                referrerPolicy="no-referrer"
                className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-1000 sepia-[.3] contrast-125 brightness-75"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-swamp-900 to-transparent z-20">
                <h4 className="font-display text-2xl text-gold-400 mb-2">남부의 환대, 그 이면</h4>
                <p className="font-serif text-parchment-dark italic">
                  표면적으로는 풍요롭고 평화로운 시골 마을. 주민들은 외지인에게 정착을 돕는 듯하나, 그 이면에는 빚으로 얽히고설킨 잔혹한 지배 구조가 숨쉬고 있습니다.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
