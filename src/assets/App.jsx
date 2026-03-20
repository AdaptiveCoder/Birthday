import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Photo1 from "./Photo1.jpeg"
import Photo2 from "./Photo2.jpeg"
import Photo5 from "./Photo5.jpeg"
import Photo3 from "./Photo3.jpeg"
import Photo4 from "./Photo4.jpeg"
import Photo6 from "./Photo6.jpeg"

function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-300 text-center px-4 py-8 sm:py-12">
      <motion.h1 
        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white drop-shadow-2xl leading-tight"
        initial={{ scale: 0 }} 
        animate={{ scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        🎉 Happy Birthday 🎉
      </motion.h1>

      <motion.h2 
        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-pink-600 mt-4 font-black drop-shadow-lg"
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Alisha 💖
      </motion.h2>

      <div className="flex flex-col sm:flex-row gap-4 mt-10 sm:mt-12 max-w-md sm:max-w-2xl mx-auto w-full px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <Link 
            to="/reasons" 
            className="block w-full sm:w-auto px-6 py-4 bg-pink-500 text-white rounded-2xl text-lg sm:text-xl font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 text-center"
          >
            Why Special 💖
          </Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
          <Link 
            to="/message" 
            className="block w-full sm:w-auto px-6 py-4 bg-purple-500 text-white rounded-2xl text-lg sm:text-xl font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 text-center"
          >
            Message 💌
          </Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <Link 
            to="/surprise" 
            className="block w-full sm:w-auto px-6 py-4 bg-yellow-500 text-white rounded-2xl text-lg sm:text-xl font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 text-center"
          >
            Surprise 🎁
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

function Reasons() {
  const reasons = [
    { text: "It’s not a song… but you feel like one 💖", img: Photo1 },
    { text: "Not perfect… just perfect for me ✨", img: Photo2 },
    { text: "Somewhere between hi & goodnight… you became my favorite 💫", img: Photo4 },
    { text: "No big words… bas tu achi lagti hai ❤️", img: Photo3 },
    { text: "You’re that one person I never get tired of 💭", img: Photo5 },
    { text: "And I don’t know when… but you became my favorite 💯", img: Photo6 }
  ];

  return (
    <div className="h-screen bg-gradient-to-br from-pink-200 via-purple-100 to-indigo-200 p-3 sm:p-4 lg:p-6 py-6 sm:py-8 lg:py-12 overflow-hidden">
      <Link 
        to="/" 
        className="mb-4 sm:mb-6 inline-block text-pink-600 hover:text-pink-800 font-semibold text-sm sm:text-base lg:text-lg transition-colors duration-300 bg-white/80 px-4 py-2 rounded-xl shadow-md hover:shadow-lg"
      >
        ← Piche Aao
      </Link>

      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center mb-6 sm:mb-8 lg:mb-10 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent font-bold drop-shadow-lg leading-tight px-2"
      >
        Why Alisha is Special 💖
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto h-[calc(100vh-10rem)] sm:h-[calc(100vh-12rem)] lg:h-[calc(100vh-14rem)] overflow-hidden px-2">
        {reasons.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.6 }}
            whileHover={{ 
              scale: 1.03, 
              rotateX: 3, 
              rotateY: 3,
              boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.2)"
            }}
            whileTap={{ scale: 0.98 }}
            className="group bg-white/85 backdrop-blur-sm rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-400 border border-white/60 h-full flex flex-col"
          >
            <div className="flex-shrink-0 pt-3 sm:pt-4 px-2 sm:px-3 flex items-center justify-center">
              <motion.img 
                src={item.img} 
                alt=""
                className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 object-cover rounded-lg sm:rounded-xl shadow-md group-hover:shadow-lg transition-all duration-300 mx-auto ring-2 ring-pink-200/60"
              />
            </div>
            
            <div className="flex-1 flex items-center justify-center p-3 sm:p-4 pb-5 sm:pb-6 px-2">
              <motion.p 
                className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold text-gray-800 leading-tight tracking-wide text-center break-words px-1"
                whileHover={{ color: '#ec4899' }}
              >
                {item.text}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Message() {
  const navigate = useNavigate();
  const text = `From your laughter to your quiet looks… every bit of you makes my heart smile 💖

You’re not just someone I admire, you’re someone I cherish ✨

And somehow… you became my favorite ❤️`;
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;
    const type = () => {
      if (i < text.length) {
        setDisplayed((prev) => prev + text.charAt(i));
        i++;
        setTimeout(type, 50);
      }
    };
    type();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-400 via-pink-300 to-purple-500 text-white p-4 sm:p-6 lg:p-8 text-center relative overflow-hidden">
      <motion.button
        onClick={() => navigate(-1)}
        className="absolute top-4 sm:top-6 left-4 sm:left-6 bg-white/90 backdrop-blur-sm text-purple-700 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl shadow-xl hover:shadow-2xl font-semibold text-sm sm:text-base border border-purple-200 transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← Back
      </motion.button>

      <div className="max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl mx-auto mt-12 sm:mt-16">
        <motion.p 
          className="whitespace-pre-line text-lg sm:text-xl md:text-2xl lg:text-3xl font-light leading-relaxed tracking-wide px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {displayed}
        </motion.p>
      </div>

      {/* Floating hearts for message page */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl sm:text-3xl"
            style={{ left: `${i * 10}%`, top: '80%' }}
            animate={{ y: -200, opacity: [0, 1, 0], rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, delay: i * 0.3 }}
          >
            💕
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Surprise() {
  const navigate = useNavigate();
  const [hearts, setHearts] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          x: Math.random() * 100,
          y: 100,
          size: Math.random() * 15 + 8
        }
      ].slice(-12));
    }, 400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let i = 0;
    const text = "You are AMAZING! 🌟 Alisha, you're one of a kind! ✨";
    const timer = setInterval(() => {
      setMessage(text.slice(0, i));
      i++;
      if (i > text.length) {
        clearInterval(timer);
        // Loop effect
        setTimeout(() => setMessage(''), 3000);
      }
    }, 120);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-200 relative overflow-hidden px-4 py-8 sm:py-12">
      {/* Floating Hearts */}
      {hearts.map(heart => (
        <motion.div
          key={heart.id}
          className="absolute text-lg sm:text-2xl"
          style={{ left: `${heart.x}%`, fontSize: `${heart.size}px` }}
          initial={{ y: heart.y, opacity: 1 }}
          animate={{ y: -120, opacity: 0, rotate: 360 }}
          transition={{ duration: 3.5 }}
        >
          💖
        </motion.div>
      ))}

      {/* Responsive Sparkle Particles */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 bg-yellow-400 rounded-full"
            style={{
              left: `${(i * 18) % 100}%`,
              top: `${(i * 13) % 100}%`
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.4, 1, 0.4]
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.15
            }}
          />
        ))}
      </div>

      <motion.button
        onClick={() => navigate(-1)}
        className="absolute top-4 sm:top-6 left-4 sm:left-6 bg-white/90 backdrop-blur-sm text-yellow-700 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl shadow-xl hover:shadow-2xl font-semibold text-sm sm:text-base border border-yellow-200 transition-all"
        whileHover={{ scale: 1.05, rotate: 2 }}
        whileTap={{ scale: 0.95 }}
      >
        ← Back
      </motion.button>

      <div className="flex flex-col items-center justify-center min-h-[85vh] sm:min-h-[90vh]">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, bounce: 0.2 }}
          className="text-center mb-8 sm:mb-12 px-2"
        >
          <motion.h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-500 bg-clip-text text-transparent drop-shadow-2xl leading-tight">
            {message.split(' ').map((word, i) => (
              <motion.span
                key={i}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.12 }}
                className="inline-block"
              >
                {word}{' '}
              </motion.span>
            ))}
          </motion.h1>
          
          <motion.p 
            className="text-lg sm:text-xl md:text-2xl mt-6 font-semibold text-white/95 drop-shadow-lg px-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
          >
            The world shines brighter because of you ✨
          </motion.p>
        </motion.div>

        <motion.button
          className="bg-white/90 backdrop-blur-sm text-purple-600 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl sm:rounded-3xl text-base sm:text-lg font-bold shadow-2xl hover:shadow-3xl border-4 border-yellow-200/50 cursor-pointer mx-auto"
          whileHover={{ 
            scale: 1.08, 
            rotate: [0, 3, -3, 0],
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.3)"
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/reasons')}
        >
          See Why You're Special 🎁
        </motion.button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reasons" element={<Reasons />} />
        <Route path="/message" element={<Message />} />
        <Route path="/surprise" element={<Surprise />} />
      </Routes>
    </Router>
  );
}
