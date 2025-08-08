import { useState, useEffect } from "react";
import { Heart, Stethoscope, Cat, Star, Gift, Activity, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function Home() {
  const [isMainMessageClicked, setIsMainMessageClicked] = useState(false);
  const [showDealDialog, setShowDealDialog] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ top: 50, left: 50 });
  const [showCatGif, setShowCatGif] = useState(false);

  const handleMainMessageClick = () => {
    setIsMainMessageClicked(true);
    setTimeout(() => setIsMainMessageClicked(false), 200);
  };

  const moveNoButton = () => {
    const newTop = Math.random() * 70 + 10; // 10% to 80%
    const newLeft = Math.random() * 70 + 10; // 10% to 80%
    setNoButtonPosition({ top: newTop, left: newLeft });
  };

  const handleYesClick = () => {
    setShowDealDialog(false);
    setShowCatGif(true);
    setTimeout(() => setShowCatGif(false), 3000); // Show for 3 seconds
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDealDialog(true);
    }, 5000); // Show dialog after 5 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-white to-festival-gold/20 pattern-overlay font-sans">
      
      {/* Floating Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {/* Cat Paw Prints */}
        <div className="absolute top-20 left-10 text-cat-orange/30 text-2xl animate-float">
          <Cat className="w-6 h-6" />
        </div>
        <div className="absolute top-40 right-20 text-cat-orange/30 text-xl animate-float" style={{ animationDelay: "1s" }}>
          <Cat className="w-5 h-5" />
        </div>
        <div className="absolute bottom-32 left-20 text-cat-orange/30 text-lg animate-float" style={{ animationDelay: "2s" }}>
          <Cat className="w-4 h-4" />
        </div>
        
        {/* Medical Elements */}
        <div className="absolute top-32 right-10 text-medical-blue/20 text-xl animate-medical-pulse">
          <Stethoscope className="w-5 h-5" />
        </div>
        <div className="absolute bottom-20 right-32 text-medical-blue/20 text-lg animate-medical-pulse" style={{ animationDelay: "1s" }}>
          <Activity className="w-4 h-4" />
        </div>
        <div className="absolute top-1/2 left-5 text-medical-blue/20 text-sm animate-medical-pulse" style={{ animationDelay: "2s" }}>
          <UserRound className="w-3 h-3" />
        </div>
        
        {/* Festival Elements */}
        <div className="absolute top-16 left-1/3 text-festival-red/20 text-xl animate-gentle-bounce">
          <Star className="w-5 h-5" />
        </div>
        <div className="absolute bottom-40 right-1/4 text-festival-gold/30 text-lg animate-gentle-bounce" style={{ animationDelay: "1.5s" }}>
          <Heart className="w-4 h-4" />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-4xl mx-auto">
          
          {/* Header Section */}
          <header className="text-center mb-12">
            <div className="inline-flex items-center justify-center space-x-4 mb-6">
              {/* Cat Icon */}
              <div className="bg-gradient-to-r from-cat-orange to-rose-gold p-4 rounded-full cat-shadow">
                <Cat className="w-6 h-6 text-white" />
              </div>
              
              {/* Rakhi Symbol */}
              <div className="bg-gradient-to-r from-festival-red to-festival-gold p-4 rounded-full shadow-lg">
                <Heart className="w-6 h-6 text-white" />
              </div>
              
              {/* Medical Symbol */}
              <div className="bg-gradient-to-r from-medical-blue to-blue-600 p-4 rounded-full shadow-lg">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-maroon mb-4">
              A Special Blend of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-festival-red via-festival-gold to-cat-orange">
                Love, Care & Meows
              </span>
            </h1>
          </header>

          {/* Main Message Section */}
          <main className="text-center mb-16">
            <div className="relative">
              {/* Decorative Border */}
              <div className="traditional-border rounded-2xl p-8 md:p-12 bg-white/80 backdrop-blur-sm">
                <div className="relative">
                  {/* Main Message */}
                  <div 
                    className={`animate-pulse-glow rounded-xl p-6 mb-6 cursor-pointer transition-transform duration-200 ${
                      isMainMessageClicked ? 'scale-105' : 'scale-100'
                    }`}
                    onClick={handleMainMessageClick}
                  >
                    <div className="text-lg md:text-xl lg:text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cat-orange via-festival-red to-festival-gold mb-4 leading-relaxed text-left max-w-4xl">
                      <p className="mb-2">Dear billu badmos,</p>
                      <p className="mb-2">Is rakshabandhan ke 'alias name Rudransh' avsar par hum dono ek dusre ki rakhsa karne aur tu meko unlimited khana khilane ka vayda karta hai ye baat ka prrof hogya hai is website ke dwara.....Aur tera gift ye hai ki jab jab tu hr 2 min me mko video call krta h bor hokar mai tko entertain karke ehsaan kardunga aur bohot khila dia tko yaar ab tu khilaega aur ajse humdono ki hisaab ki diary refresh 🫠</p>
                    </div>
                    <div className="flex justify-center space-x-2 text-2xl md:text-3xl mt-4">
                      <span className="animate-bounce">🐱</span>
                      <span className="animate-bounce" style={{ animationDelay: "0.1s" }}>❤️</span>
                      <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>🩺</span>
                    </div>
                  </div>
                  
                  {/* Subtitle */}
                  <p className="text-xl md:text-2xl text-gray-700 font-medium">
                    Where feline affection meets medical dedication and festive celebration
                  </p>
                </div>
              </div>
            </div>
          </main>

          {/* Theme Sections */}
          <section className="grid md:grid-cols-3 gap-8 mb-12">
            
            {/* Cat Theme */}
            <div className="bg-gradient-to-br from-cat-orange/10 to-cream p-6 rounded-xl border-2 border-cat-orange/30 hover:border-cat-orange/60 transition-all duration-300 hover:shadow-lg group hover:-translate-y-1">
              <div className="text-center">
                <div className="text-4xl mb-4 group-hover:animate-gentle-bounce">
                  <Cat className="w-10 h-10 text-cat-orange mx-auto" />
                </div>
                <h3 className="text-xl font-display font-semibold text-gray-800 mb-2">Feline Love</h3>
                <p className="text-gray-600">
                  Billion se sneh apni dosti ki neev hai tujhe jald hi ek jeeta jagta gift milega
                </p>
                <div className="mt-4 flex justify-center space-x-2 text-cat-orange">
                  <Cat className="w-4 h-4" />
                  <Heart className="w-4 h-4" />
                  <Cat className="w-4 h-4" />
                </div>
              </div>
            </div>
            
            {/* Rakshabandhan Theme */}
            <div className="bg-gradient-to-br from-festival-red/10 to-festival-gold/10 p-6 rounded-xl border-2 border-festival-red/30 hover:border-festival-red/60 transition-all duration-300 hover:shadow-lg group hover:-translate-y-1">
              <div className="text-center">
                <div className="text-4xl mb-4 group-hover:animate-gentle-bounce">
                  <Heart className="w-10 h-10 text-festival-red mx-auto" />
                </div>
                <h3 className="text-xl font-display font-semibold text-gray-800 mb-2">Festival Spirit</h3>
                <p className="text-gray-600">
                  Ye dekh dost dil aesa dikhta hai tere paas to hai hi ni
                </p>
                <div className="mt-4 flex justify-center space-x-2 text-festival-gold">
                  <Star className="w-4 h-4" />
                  <Gift className="w-4 h-4" />
                  <Star className="w-4 h-4" />
                </div>
              </div>
            </div>
            
            {/* Medical Theme */}
            <div className="bg-gradient-to-br from-medical-blue/10 to-blue-50 p-6 rounded-xl border-2 border-medical-blue/30 hover:border-medical-blue/60 transition-all duration-300 hover:shadow-lg group hover:-translate-y-1">
              <div className="text-center">
                <div className="text-4xl mb-4 group-hover:animate-gentle-bounce">
                  <Stethoscope className="w-10 h-10 text-medical-blue mx-auto" />
                </div>
                <h3 className="text-xl font-display font-semibold text-gray-800 mb-2">Medical Excellence</h3>
                <p className="text-gray-600">
                  1st year wala hai zyda gyaan mat dia kr
                </p>
                <div className="mt-4 flex justify-center space-x-2 text-medical-blue">
                  <Activity className="w-4 h-4" />
                  <UserRound className="w-4 h-4" />
                  <Activity className="w-4 h-4" />
                </div>
              </div>
            </div>
          </section>

          {/* Footer Message */}
          <footer className="text-center">
            <div className="bg-gradient-to-r from-maroon/5 to-festival-gold/5 rounded-xl p-6 border border-festival-gold/20">
              <p className="text-lg text-gray-700 font-medium mb-2">
                A unique celebration where every "meow" carries the warmth of festival love and the promise of caring hands
              </p>
              <div className="flex justify-center items-center space-x-3 text-sm text-gray-500">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-festival-red animate-pulse" />
                <span>for someone special</span>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Deal Dialog */}
      <Dialog open={showDealDialog} onOpenChange={setShowDealDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cat-orange via-festival-red to-festival-gold">
              Deal manzoor?
            </DialogTitle>
          </DialogHeader>
          <div className="flex justify-center space-x-4 mt-6 relative">
            <Button 
              onClick={handleYesClick}
              className="bg-gradient-to-r from-festival-red to-festival-gold hover:from-festival-red/80 hover:to-festival-gold/80 text-white px-8 py-2 font-semibold"
            >
              Yes
            </Button>
            <Button 
              onClick={moveNoButton}
              onMouseEnter={moveNoButton}
              className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-2 font-semibold absolute transition-all duration-300"
              style={{ 
                top: `${noButtonPosition.top}%`, 
                left: `${noButtonPosition.left}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              No
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Cat GIF Overlay */}
      {showCatGif && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 text-center max-w-md mx-4">
            <div className="text-6xl mb-4 animate-bounce">🐱</div>
            <h3 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cat-orange via-festival-red to-festival-gold mb-4">
              Yayyyy! 🎉
            </h3>
            <p className="text-lg text-gray-700">
              Deal confirmed! The cat is happy! 😸
            </p>
            <div className="flex justify-center space-x-2 mt-4 text-2xl">
              <span className="animate-bounce">🐾</span>
              <span className="animate-bounce" style={{ animationDelay: "0.1s" }}>❤️</span>
              <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>🎊</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
