import { motion } from 'motion/react';

export default function System() {
  return (
    <section className="relative py-32 px-4 sm:px-6 lg:px-8 bg-swamp-900/95 border-t border-gold-500/10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <h2 className="font-display text-5xl sm:text-7xl text-gold-500 mb-6 tracking-tight">Flesh & Debt</h2>
          <p className="font-sans text-sm tracking-[0.2em] text-parchment-dark uppercase">상환 시스템: 육체 정산</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="p-8 border border-gold-500/20 rounded-2xl bg-swamp-800/50 backdrop-blur-md hover:border-gold-500/50 transition-colors duration-500"
          >
            <h3 className="font-display text-3xl text-parchment mb-4">채권자들</h3>
            <p className="font-serif text-lg text-parchment-dark leading-relaxed">
              마을 주민들은 유저의 채무를 대신 갚아줄 수 있는 '채권 대행자'들입니다. 그들의 호의는 결코 무료가 아닙니다.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-8 border border-blood-800/40 rounded-2xl bg-blood-900/10 backdrop-blur-md hover:border-blood-800 transition-colors duration-500"
          >
            <h3 className="font-display text-3xl text-parchment mb-4">상환 방식</h3>
            <p className="font-serif text-lg text-parchment-dark leading-relaxed">
              유저가 이들과 신체적 접촉이나 성 관계를 맺으면, 그 수위에 따라 베어드의 장부에서 빚이 차감됩니다. 육체가 곧 화폐입니다.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="p-8 border border-gold-500/20 rounded-2xl bg-swamp-800/50 backdrop-blur-md hover:border-gold-500/50 transition-colors duration-500"
          >
            <h3 className="font-display text-3xl text-parchment mb-4">현실적인 늪</h3>
            <p className="font-serif text-lg text-parchment-dark leading-relaxed">
              빚을 갚아도 매일 붙는 고액의 이자, 강제로 선물하는 값비싼 의상과 술, 거주비용 등이 끊임없이 합산되어 유저는 좀처럼 마을을 떠날 수 없습니다.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
