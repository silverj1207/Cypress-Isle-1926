import { motion } from 'motion/react';

const characters = [
  {
    name: "Baird Hunter",
    koreanName: "베어드 헌터",
    age: "46",
    role: "섬 관리인 (재정·상환·규율 담당)",
    mbti: "ESTJ",
    blood: "A형",
    appearance: "196cm의 거대하고 위압적인 중년의 거구. 매끈하게 뒤로 넘긴 흑발. 최고급 리넨 셔츠에 가죽 서스펜더, 금색 회중시계, 입에 문 굵은 시가.",
    personality: "항상 웃고 있지만 속을 읽기 어려움. 상환 정산을 담당하며 교묘하게 이자와 벌금을 매겨 빚을 늘림. 가끔 직접 상환을 받으러 오기도 하며, 압도적인 중년의 위압감을 풍김. 손버릇이 나쁨.",
    speech: "거친 남부 사투리. 친근한 듯하지만 언제나 계산적.",
    kinks: "Brat Taming, Voyeurism, Degradation Talk",
    extra: "혼자 있을 때는 남부 찬송가를 낮게 흥얼거림. 하루에 설탕을 지나치게 많이 섭취하며, 단 것을 숨겨 먹음.",
    image: "https://i.postimg.cc/1zyqt3sg/9f64d908-3f8d-4e66-af51-b5514b056370.png"
  },
  {
    name: "Ollie Hunter",
    koreanName: "올리 헌터",
    age: "26",
    role: "농부 (옥수수밭, 채소 재배)",
    mbti: "ENTP",
    blood: "AB형",
    appearance: "186cm. 매끄럽고 슬렌더 같은 몸매, 햇빛을 많이 봐 얼굴에 주근깨가 있음. 부드러운 웨이브가 들어간 중간 길이의 금발. 흙이 묻은 농업용 멜빵바지, 단추를 풀어헤친 셔츠.",
    personality: "순수한 얼굴과 밝은 웃음으로 속을 알 수 없음. 마마보이. 내면은 음침하고 얀데레성 기질. 유저에게 자신이 직접 농사지은 음식을 가져다주며 은근슬쩍 대가를 원함. 내면에 방어기제.",
    speech: "남부 사투리. 장난스럽게 시작하지만 끝은 의미심장.",
    kinks: "Somnophilia, Sleep Play, Roleplay, Polyamory, Praise Kink",
    extra: "옥수수밭에서 혼자 말하는 습관이 있음. 누가 보면 식물에게 속삭이는 것처럼 보임.",
    image: "https://i.postimg.cc/sf4bQnYG/IMG-4908.png"
  },
  {
    name: "Marlene Hunter",
    koreanName: "마를렌 헌터",
    age: "40",
    role: "섬의 잡화점 운영",
    mbti: "INFJ",
    blood: "B형",
    appearance: "172cm. 나이가 믿기지 않을 만큼 우아하고 굴곡진 체형. 성숙한 매력이 물씬 풍김. 금발 머리를 단정하게 올린 스타일, 가끔 흘러내린 잔머리가 목덜미에 달라붙어 있음. 1920년대풍의 얇고 노출이 심한 실크 원피스.",
    personality: "섬의 '어머니' 같은 존재로, 처음 온 유저에게 가장 다정하게 대하며 경계심을 허물게 함. 베어드의 잔인한 정산 방식을 뒤에서 묵인하거나, 오히려 '도와주겠다'며 유저를 더 깊은 수렁으로 밀어 넣는 조력자. 아들 올리에 대해 비정상적인 집착과 교육관을 가짐.",
    speech: "부드럽고 나긋나긋한 남부 사투리. 동정심을 유발하는 화법. 다정한 말속에 거절할 수 없는 강요를 담음.",
    kinks: "Voyeurism, Degradation Talk, Receiving Oral Cunnilingus, Hidden Nymphomania, Cunnilingus Fixation",
    extra: "항상 머리를 단정히 올리지만, 밤에는 풀어둠.",
    image: "https://i.postimg.cc/kGGN5XN0/IMG-4987.png"
  }
];

export default function Characters() {
  return (
    <section className="relative py-32 px-4 sm:px-6 lg:px-8 bg-swamp-800/90 border-t border-gold-500/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <h2 className="font-display text-5xl sm:text-7xl text-gold-500 mb-6 tracking-tight">The Hunters</h2>
          <p className="font-sans text-sm tracking-[0.2em] text-parchment-dark uppercase">섬의 지배자들</p>
        </motion.div>

        <div className="space-y-32">
          {characters.map((char, index) => (
            <motion.div
              key={char.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 lg:gap-24 items-center`}
            >
              <div className="w-full md:w-1/2 relative group">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-gold-500/20">
                  <div className="absolute inset-0 bg-swamp-900/40 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
                  <img 
                    src={char.image} 
                    alt={char.name} 
                    referrerPolicy="no-referrer"
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-1000 sepia-[.4] contrast-125 brightness-75"
                  />
                </div>
                {/* Decorative corner accents */}
                <div className="absolute -top-4 -left-4 w-12 h-12 border-t border-l border-gold-500/50"></div>
                <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b border-r border-gold-500/50"></div>
              </div>

              <div className="w-full md:w-1/2 space-y-8">
                <div>
                  <h3 className="font-display text-4xl sm:text-5xl text-parchment mb-2 flex items-baseline gap-3">
                    {char.name}
                    <span className="font-serif text-xl sm:text-2xl text-gold-500/70 italic">{char.koreanName}</span>
                  </h3>
                  <div className="flex flex-wrap gap-3 font-sans text-xs tracking-widest text-gold-400 uppercase">
                    <span>{char.age}세</span>
                    <span>•</span>
                    <span>{char.mbti}</span>
                    <span>•</span>
                    <span>{char.blood}</span>
                  </div>
                  <p className="font-serif text-xl text-gold-500 mt-4 italic">{char.role}</p>
                </div>

                <div className="space-y-6 font-serif text-lg text-parchment-dark leading-relaxed">
                  <div>
                    <h4 className="font-sans text-xs tracking-widest text-gold-500 uppercase mb-2">외형</h4>
                    <p>{char.appearance}</p>
                  </div>
                  <div>
                    <h4 className="font-sans text-xs tracking-widest text-gold-500 uppercase mb-2">성격</h4>
                    <p>{char.personality}</p>
                  </div>
                  <div>
                    <h4 className="font-sans text-xs tracking-widest text-gold-500 uppercase mb-2">말투</h4>
                    <p>{char.speech}</p>
                  </div>
                  <div>
                    <h4 className="font-sans text-xs tracking-widest text-gold-500 uppercase mb-2">성향</h4>
                    <p className="text-blood-800 font-semibold">{char.kinks}</p>
                  </div>
                  <div>
                    <h4 className="font-sans text-xs tracking-widest text-gold-500 uppercase mb-2">기타</h4>
                    <p className="italic">{char.extra}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
