import {  useState, } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower, Heart, PartyPopper, Utensils, Star, Volume2, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';

const App = () => {
  const [yesSize, setYesSize] = useState(1);
  const [noCount, setNoCount] = useState(0);
  const [showFinal, setShowFinal] = useState(false);
  const [yesOffset, setYesOffset] = useState({ x: 0, y: 0 });
  const [hasEscaped, setHasEscaped] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // --- SYSTÈME DE MUSIQUE ---
  // On utilise l'ID de ta vidéo : fukGbiPuBjU
  const videoId = "fukGbiPuBjU";

  const toggleMusic = () => {
    setIsPlaying(!isPlaying);
  };

// --- GÉNÉRATEURS D'ÉLÉMENTS (CORRIGÉS POUR ÉVITER LES ERREURS D'IMPURETÉ) ---
  
  // Fonction utilitaire pour générer les données une seule fois
  const generateElements = (count: number, emojis: string[], baseDuration: number, rangeDuration: number) => {
    return [...Array(count)].map((_, i) => ({
      id: i,
      emoji: emojis[i % emojis.length],
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 25 + 15,
      duration: Math.random() * rangeDuration + baseDuration,
      delay: Math.random() * 5, // Ajout d'un delay aléatoire pour désynchroniser
      moveX: (Math.random() - 0.5) * 80,
      moveY: (Math.random() - 0.5) * 80,
    }));
  };

  // On utilise useState avec une fonction d'initialisation. 
  // React n'exécutera cette fonction QU'UNE SEULE FOIS au montage du composant.
  const [heroElements] = useState(() => 
    generateElements(25, ["✨", "💖", "🌸", "⭐", "🎈", "🎂", "🎊", "🥳"], 3, 5)
  );

  const [floralElements] = useState(() => 
    generateElements(25, ["🌸", "🌹", "🌷", "🍃", "✨", "🦋", "🌼"], 4, 6)
  );

  const [heartElements] = useState(() => 
    generateElements(30, ["❤️", "💖", "✨", "🫂", "🩹", "🕊️", "💎"], 4, 4)
  );

  const [foodElements] = useState(() => 
    generateElements(30, ["🍕", "🍔", "🍟", "🍣", "🍦", "🍹", "🍰", "🍷", "🌮"], 5, 5)
  );
  // --- LOGIQUE ---
  const handleYesHover = () => {
    if (!hasEscaped) {
      const randomX = (Math.random() - 0.5) * 200;
      const randomY = (Math.random() - 0.5) * 200;
      setYesOffset({ x: randomX, y: randomY });
      setHasEscaped(true);
    }
    if (!isPlaying) setIsPlaying(true); // Active la musique au survol/clic
  };

  const handleNoClick = () => {
    setNoCount(noCount + 1);
    setYesSize(yesSize + 0.5);
    setYesOffset({ x: 0, y: 0 });
    if (!isPlaying) setIsPlaying(true);
  };

  const handleYesClick = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#EC4899', '#8B5CF6', '#FFFFFF']
    });
    setShowFinal(true);
  };

  const sectionVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-[#FFF5F7] text-slate-800 overflow-x-hidden selection:bg-pink-200" onClick={() => !isPlaying && setIsPlaying(true)}>
      
      {/* LECTEUR YOUTUBE INVISIBLE */}
      <div className="fixed opacity-0 pointer-events-none">
        {isPlaying && (
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}`}
            allow="autoplay"
          ></iframe>
        )}
      </div>

      {/* BOUTON DE CONTRÔLE MUSIQUE FLOTTANT */}
      <button 
        onClick={(e) => { e.stopPropagation(); toggleMusic(); }}
        className="fixed top-6 right-6 z-50 bg-white/50 backdrop-blur-md p-4 rounded-full shadow-lg border border-white hover:scale-110 transition-all text-pink-600"
      >
        {isPlaying ? <Volume2 size={24} className="animate-pulse" /> : <VolumeX size={24} />}
      </button>

      {/* SECTION 1 : ACCUEIL */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center relative overflow-hidden bg-linear-to-br from-pink-200 via-[#FFF5F7] to-purple-100">
        <div className="absolute inset-0 pointer-events-none select-none">
          {heroElements.map((el) => (
            <motion.div
              key={el.id} className="absolute"
              style={{ left: `${el.x}%`, top: `${el.y}%`, fontSize: el.size, zIndex: 0 }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 0.7, 0], scale: [0, 1.2, 0.8], x: el.moveX, y: el.moveY, rotate: [0, 45, -45, 0] }}
              transition={{ duration: el.duration, repeat: Infinity, delay: el.delay, ease: "easeInOut" }}
            >
              {el.emoji}
            </motion.div>
          ))}
        </div>

        <motion.div initial="hidden" animate="visible" variants={sectionVariants} className="relative z-10 bg-white/30 backdrop-blur-md p-10 rounded-[4rem] border border-white/50 shadow-2xl">
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-linear-to-r from-pink-500 to-purple-500 text-white font-black text-sm mb-8 shadow-lg">
            <PartyPopper size={16} /> <span>ÉDITION ULTIME 2026</span> <PartyPopper size={16} />
          </motion.div>

          {!isPlaying && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-pink-500 font-bold mb-4 animate-bounce">
              Clique n'importe où pour la musique 🎵
            </motion.p>
          )}

          <div className="relative mb-12">
            <motion.div animate={{ scale: [1, 1.4, 1], rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute inset-0 bg-linear-to-tr from-pink-400 to-purple-400 rounded-full blur-[60px] opacity-40" />
            <motion.div whileHover={{ scale: 1.05 }} className="relative w-64 h-64 md:w-80 md:h-80 rounded-[3rem] border-12 border-white shadow-2xl overflow-hidden mx-auto z-10">
              <img src="pierette.png" alt="Pierrette" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute -top-10 -left-10 text-7xl">👑</motion.div>
            <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} className="absolute -bottom-8 -right-8 text-6xl">🥳</motion.div>
          </div>
          
          <motion.div variants={itemVariants} className="space-y-6">
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-none">
              <span className="text-slate-900 font-serif">HAPPY</span><br/>
              <span className="italic text-transparent bg-clip-text bg-linear-to-r from-pink-600 via-purple-600 to-pink-600">PIERRETTE</span>
            </h1>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 2 : LE MESSAGE */}
      <section className="min-h-screen flex items-center justify-center p-6 bg-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none">
          {floralElements.map((el) => (
            <motion.div
              key={el.id} className="absolute"
              style={{ left: `${el.x}%`, top: `${el.y}%`, fontSize: el.size }}
              animate={{ opacity: [0, 0.5, 0], y: [0, -100, -200], x: el.moveX, rotate: 360 }}
              transition={{ duration: el.duration, repeat: Infinity, ease: "linear" }}
            >
              {el.emoji}
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ amount: 0.3 }} variants={sectionVariants}
          className="max-w-3xl bg-linear-to-br from-pink-50/80 to-orange-50/80 backdrop-blur-md p-10 md:p-20 rounded-[5rem] border border-pink-100 shadow-2xl text-center relative z-10"
        >
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }}>
            <Flower className="text-pink-400 mb-8 w-20 h-20 mx-auto" />
          </motion.div>
          <div className="space-y-8 text-2xl md:text-4xl font-serif text-slate-700">
            <motion.p variants={itemVariants}>Une nouvelle année s'offre à toi telle une fleur, unique et parfumée. 🌸</motion.p>
            <motion.p variants={itemVariants} className="font-bold text-pink-600">Allah va gérer le reste ! ✨</motion.p>
          </div>
        </motion.div>
      </section>

      {/* SECTION 3 : RÉCONCILIATION */}
      <section className="min-h-screen flex items-center justify-center p-6 bg-slate-950 overflow-hidden relative">
        <div className="absolute inset-0 pointer-events-none select-none">
          {heartElements.map((el) => (
            <motion.div
              key={el.id} className="absolute"
              style={{ left: `${el.x}%`, top: `${el.y}%`, fontSize: el.size }}
              animate={{ 
                opacity: [0, 0.6, 0], 
                scale: [0.5, 1.2, 0.8], 
                y: [0, el.moveY], 
                x: [0, el.moveX],
                rotate: [0, 20, -20, 0] 
              }}
              transition={{ duration: el.duration, repeat: Infinity, delay: el.delay, ease: "easeInOut" }}
            >
              {el.emoji}
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ amount: 0.3 }} variants={sectionVariants}
          className="max-w-3xl bg-white/5 backdrop-blur-xl p-10 md:p-16 rounded-[4rem] border border-white/10 shadow-3xl text-center z-10"
        >
          <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
            <Heart className="text-red-500 w-20 h-20 mx-auto mb-10 fill-red-500 shadow-[0_0_30px_rgba(239,68,68,0.5)]" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 italic">Le logiciel 'Ami' a été mis à jour... 🔄</h2>
          <p className="text-xl md:text-2xl text-slate-300 leading-relaxed border-l-8 border-pink-500 pl-8 text-left bg-white/5 py-8 rounded-r-3xl">
            "J'ai merdé, mais ton pardon est la plus belle preuve de ton grand cœur. Effaçons ces kilomètres invisibles entre nous."
          </p>
        </motion.div>
      </section>

      {/* SECTION 4 : LE JEU DU RESTO */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 bg-pink-50 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none">
          {foodElements.map((el) => (
            <motion.div
              key={el.id} className="absolute"
              style={{ left: `${el.x}%`, top: `${el.y}%`, fontSize: el.size }}
              animate={{ 
                opacity: [0, 0.5, 0], 
                scale: [0.8, 1.1, 0.8], 
                y: [0, el.moveY], 
                x: [0, el.moveX],
                rotate: [0, 360] 
              }}
              transition={{ duration: el.duration, repeat: Infinity, delay: el.delay, ease: "linear" }}
            >
              {el.emoji}
            </motion.div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {!showFinal ? (
            <motion.div 
              key="question" initial="hidden" whileInView="visible" variants={sectionVariants}
              className="bg-white/80 backdrop-blur-lg p-12 rounded-[4rem] shadow-2xl text-center max-w-lg w-full border-b-12 border-pink-200 relative z-10"
            >
              <Utensils className="w-16 h-16 text-pink-500 mx-auto mb-8 animate-bounce" />
              {noCount > 0 && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mb-8 bg-white p-4 rounded-3xl shadow-inner">
                  <img src="chat.png" alt="Chaton" className="w-32 h-32 mx-auto rounded-full border-4 border-pink-100 shadow-lg object-cover" />
                  <p className="text-pink-600 font-black mt-4 text-xl italic">{noCount === 1 ? "T'es sûre ? 🥺" : "Même lui a faim..."}</p>
                </motion.div>
              )}
              <h3 className="text-3xl md:text-4xl font-black mb-12 text-slate-800 tracking-tight">On va au resto pour fêter ça ? 🥂</h3>
              <div className="relative h-32 flex items-center justify-center gap-8">
                <motion.button
                  animate={{ x: yesOffset.x, y: yesOffset.y, scale: yesSize }}
                  onMouseEnter={handleYesHover} onClick={handleYesClick}
                  className="bg-green-500 hover:bg-green-600 text-white px-12 py-5 rounded-full font-black text-2xl shadow-xl z-50 transition-colors border-b-4 border-green-700 active:border-0"
                >
                  OUI ! ✅
                </motion.button>
                {noCount < 6 && (
                  <motion.button
                    whileHover={{ x: [0, 5, -5, 0] }} onClick={handleNoClick}
                    className="bg-slate-100 text-slate-400 px-8 py-3 rounded-full font-bold hover:bg-red-50 hover:text-red-400 transition-all shadow-sm"
                  >
                    Non ❌
                  </motion.button>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div key="final" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="text-center z-10">
              <div className="bg-white p-16 rounded-[5rem] shadow-3xl border-t-12 border-green-400">
                <PartyPopper className="w-32 h-32 text-green-500 mx-auto mb-8 animate-bounce" />
                <h2 className="text-5xl font-black text-slate-900 mb-6">C'est validé ! 🎉</h2>
                <p className="text-2xl text-slate-600 mb-12 italic">"Prépare ton estomac, Pierrette !"</p>
                <motion.a 
                  whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                  href="https://wa.me/TON_NUMERO"
                  className="inline-flex items-center gap-4 bg-pink-600 text-white px-12 py-6 rounded-full font-black text-2xl shadow-pink-300 shadow-2xl"
                >
                  <Star fill="white" /> On s'organise sur WhatsApp !
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <footer className="p-12 text-center text-slate-400 font-bold tracking-widest bg-white">
        FAIT AVEC ❤️ POUR PIERRETTE • 2026
      </footer>
    </div>
  );
};

export default App;