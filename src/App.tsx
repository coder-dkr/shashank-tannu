import { motion } from 'framer-motion';
import BalloonsSection from './components/BalloonsSection';
import LetterReveal from './components/LetterReveal';
import BirthdayAnimation from './components/BirthdayAnimation';
import BirthdayCake from './components/BirthdayCake';
import BalloonAnimation from './components/BalloonAnimation';

function App() {
  return (
    <div className="relative">
    
      
        <section className="relative overflow-hidden">
        <BirthdayCake />
      </section>
      <section className="h-screen relative ">
        <BirthdayAnimation />
      </section>

    

      {/* Balloons Section */}
      <section className="h-screen relative overflow-hidden">
        <BalloonsSection />
      </section>
      <section className="h-screen relative overflow-hidden">
        <BalloonAnimation />
      </section>


      {/* Scroll Indicator */}
      <motion.div
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-white rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </div>
      </motion.div>
    </div>
  );
}

export default App;