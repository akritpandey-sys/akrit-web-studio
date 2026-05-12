import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card } from '../components/ui/card';
import { toast } from 'sonner';
import { Zap, ChevronRight, ChevronLeft, Building2, Store, Laptop, Camera, Briefcase, Plus } from 'lucide-react';

const STEPS = [
  {
    id: 'businessType',
    title: 'Niche Analysis',
    question: 'What type of business are we scaling?',
    options: [
      { id: 'Gym', icon: <Zap /> },
      { id: 'Cafe', icon: <Store /> },
      { id: 'Clothing Brand', icon: <Camera /> },
      { id: 'Real Estate', icon: <Building2 /> },
      { id: 'Startup', icon: <Laptop /> },
      { id: 'Agency', icon: <Briefcase /> },
      { id: 'Other', icon: <Plus /> }
    ]
  },
  {
    id: 'projectType',
    title: 'Blueprint Selection',
    question: 'What is the primary objective of this project?',
    options: [
      { id: 'Portfolio', icon: <Camera /> },
      { id: 'E-commerce', icon: <Store /> },
      { id: 'AI Automation', icon: <Zap /> },
      { id: 'Booking System', icon: <Laptop /> }
    ]
  },
  {
    id: 'budget',
    title: 'Resource Allocation',
    question: 'Define your investment scale (INR).',
    options: [
      { id: 5000, label: '₹5,000' },
      { id: 15000, label: '₹15,000' },
      { id: 30000, label: '₹30,000' },
      { id: 50000, label: '₹50,000+' }
    ]
  }
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<any>({});
  const { user, profile, setProfile } = useAuth();
  const navigate = useNavigate();

  const handleNext = async () => {
    if (!formData[STEPS[currentStep].id]) {
      toast.error("Please select an option to continue.");
      return;
    }

    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      await completeOnboarding();
    }
  };

  const completeOnboarding = async () => {
    try {
      const userRef = doc(db, 'users', user!.uid);
      const update = {
        ...formData,
        onboardingCompleted: true,
        updatedAt: new Date().toISOString()
      };
      await updateDoc(userRef, update);
      setProfile({ ...profile!, ...update });
      toast.success("Onboarding successful. Welcome to the Dashboard.");
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const progress = ((currentStep + 1) / STEPS.length) * 100;

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6 overflow-hidden">
      {/* Background Gradients */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_right,#1a1a1a,transparent)] pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_bottom_left,#0c0c0c,transparent)] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl relative z-10"
      >
        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/5 rounded-full mb-12 overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-neon-green shadow-[0_0_15px_rgba(57,255,20,0.5)]"
          />
        </div>

        <div className="mb-12">
          <p className="text-neon-green font-mono text-xs tracking-[0.3em] uppercase mb-2">Step 0{currentStep + 1} / {STEPS.length}</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">{STEPS[currentStep].title}</h2>
          <p className="text-white/40 mt-4 text-xl">{STEPS[currentStep].question}</p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          >
            {STEPS[currentStep].options.map((option: any) => (
              <button
                key={option.id}
                onClick={() => setFormData({ ...formData, [STEPS[currentStep].id]: option.id })}
                className={`flex flex-col items-center justify-center p-8 rounded-3xl border-2 transition-all group ${
                  formData[STEPS[currentStep].id] === option.id 
                  ? 'bg-neon-green border-neon-green text-black scale-95 shadow-[0_0_30px_rgba(57,255,20,0.2)]' 
                  : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <div className={`w-12 h-12 flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${
                  formData[STEPS[currentStep].id] === option.id ? 'text-black' : 'text-neon-green'
                }`}>
                  {option.icon ? React.cloneElement(option.icon, { size: 32 }) : <span className="font-bold">{option.label}</span>}
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold font-mono">{option.label || option.id}</span>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            disabled={currentStep === 0}
            onClick={() => setCurrentStep(prev => prev - 1)}
            className="text-white/40 hover:text-white"
          >
            <ChevronLeft className="mr-2 w-4 h-4" /> PREVIOUS PROTOCOL
          </Button>
          
          <Button 
            onClick={handleNext}
            className="bg-white text-black hover:bg-neon-green h-14 px-10 rounded-2xl font-bold text-lg"
          >
            {currentStep === STEPS.length - 1 ? 'INITIALIZE ENGINE' : 'CONTINUE'} <ChevronRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
