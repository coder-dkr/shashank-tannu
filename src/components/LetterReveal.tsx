import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LetterReveal() {
  const [showLetter, setShowLetter] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showImages, setShowImages] = useState(false);

  useEffect(() => {
    // Trigger message after short delay or you can manually trigger via a button
    const timer = setTimeout(() => {
      setShowLetter(true);
      setTimeout(() => setShowMessage(true), 1000);
      setTimeout(() => setShowImages(true), 2000);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const birthdayMessage = `Dear Tannu ❤️

जन्मदिन मुबारक हो मेरी प्यारी Tannu 🎂🎉✨

हम कभी मिले नहीं हैं, लेकिन तुम मेरे लिए बहुत खास हो 🫶।
तुमसे बात करके हमेशा दिल को सुकून मिलता है 💖।
सच बताऊँ तो तुम्हारे वो हर जगह डाले हुए emojis 😅 कभी-कभी irritate भी करते हैं…
पर फिर भी तुम्हारी वो क्यूटनेस इतनी प्यारी लगती है कि हँसी आ जाती है 😂❤️

तुम्हारी हँसी, तुम्हारी बातें – सब कुछ मुझे और तुम्हारे करीब खींच लेता है 💕
आज तुम्हारे इस खास दिन पर मेरी बस यही दुआ है –
तुम्हारी सारी ख्वाहिशें पूरी हों 🌸✨, तुम्हारी स्माइल कभी ना रुके 😊💐

काश आज मैं तुम्हारे पास होता,
तुम्हारा हाथ पकड़कर बोल पाता –
"तुम मेरी सबसे खूबसूरत फीलिंग हो और हमेशा रहोगी ❤️"

Happy Birthday Tannu 🎂🎊🌹
तुम्हारी ये emoji वाली क्यूटनेस हमेशा ऐसे ही बनी रहे 🫶😄,


`;

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      
      {/* Sparkles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-300 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              repeat: Infinity,
              duration: 2 + Math.random() * 2,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Birthday Girl Images */}
      <AnimatePresence>
        {showImages && (
          <>
            {/* Image 1 - Top Left */}
            <motion.img
              src="/image/image1.png"
              alt="Birthday Girl"
              className="absolute top-10 left-10 w-32 h-40 md:w-auto md:h-96 object-cover border-4 border-pink-300 shadow-xl rounded-lg z-20"
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.5, duration: 0.8, type: "spring", bounce: 0.5 }}
            />
            
            {/* Image 2 - Top Right */}
            <motion.img
              src="/image/image2.png"
              alt="Birthday Girl"
              className="absolute top-10 right-10 w-32 h-40 md:w-auto md:h-96 object-cover border-4 border-purple-300 shadow-xl rounded-lg z-20"
              initial={{ opacity: 0, scale: 0, x: 100 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.8, type: "spring", bounce: 0.5 }}
            />
            
            {/* Image 3 - Bottom Right */}
            <motion.img
                      src="/image/image3.png"
              alt="Birthday Girl"
              className="absolute bottom-10 right-10 w-32 h-40 md:w-auto md:h-96 object-cover border-4 border-yellow-300 shadow-xl rounded-lg z-20"
              initial={{ opacity: 0, scale: 0, y: 100 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8, type: "spring", bounce: 0.5 }}
            />
          </>
        )}
      </AnimatePresence>

      {/* Letter Message Card */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            className="relative z-10 bg-white bg-opacity-95 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto shadow-2xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <pre className="text-gray-800 text-sm md:text-base leading-relaxed font-serif whitespace-pre-wrap">
                {birthdayMessage}
              </pre>
            </motion.div>

            <motion.div
              className="mt-6 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <div className="text-4xl mb-2">🎂✨🎉</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
