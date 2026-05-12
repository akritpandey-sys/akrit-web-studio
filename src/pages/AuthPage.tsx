import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';
import { Zap, Github, Globe } from 'lucide-react';

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const [isLogin, setIsLogin] = useState(searchParams.get('mode') !== 'signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        toast.success("Welcome back to the future.");
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName || 'Pioneer',
          role: 'user',
          onboardingCompleted: false,
          createdAt: new Date().toISOString()
        });
        toast.success("Initiating onboarding sequence.");
      }
      navigate('/onboarding');
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const docRef = doc(db, 'users', user.uid);
      const docSnap = await getDoc(docRef);
      
      if (!docSnap.exists()) {
        await setDoc(docRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          role: 'user',
          onboardingCompleted: false,
          createdAt: new Date().toISOString()
        });
      }
      navigate('/onboarding');
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 bg-[radial-gradient(circle_at_50%_50%,#1a1a1a_0%,#000_100%)]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-neon-green rounded-2xl flex items-center justify-center rotate-12 mx-auto mb-6 shadow-[0_0_30px_rgba(57,255,20,0.3)]">
            <Zap className="text-black w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold tracking-tighter mb-2">
            {isLogin ? 'WELCOME BACK' : 'JOIN THE FUTURE'}
          </h1>
          <p className="text-white/40 font-mono text-xs uppercase tracking-widest">
            AUTHENTICATION REQUIRED TO PROCEED
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-green to-transparent opacity-50" />
          
          <form onSubmit={handleAuth} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-widest text-white/40">Email Protocol</Label>
              <Input 
                type="email" 
                placeholder="identity@future.io" 
                className="bg-black/50 border-white/10 h-12 focus:border-neon-green/50 transition-all rounded-xl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-widest text-white/40">Access Key</Label>
              <Input 
                type="password" 
                placeholder="••••••••" 
                className="bg-black/50 border-white/10 h-12 focus:border-neon-green/50 transition-all rounded-xl"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button 
              className="w-full h-14 bg-neon-green text-black hover:bg-white font-bold text-lg rounded-2xl transition-all shadow-[0_0_20px_rgba(57,255,20,0.2)]"
              disabled={loading}
            >
              {loading ? 'PROCESSING...' : (isLogin ? 'ENTER TERMINAL' : 'INITIALIZE ASSET')}
            </Button>
          </form>

          <div className="mt-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">OR CONNECT VIA</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="mt-6">
            <Button 
              onClick={signInWithGoogle}
              variant="outline" 
              className="w-full h-12 border-white/10 bg-white/5 hover:bg-white/10 rounded-xl"
            >
              <Globe className="mr-2 w-4 h-4" /> CONTINUE WITH GOOGLE
            </Button>
          </div>

          <div className="mt-6 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-xs font-medium text-white/40 hover:text-neon-green transition-colors uppercase tracking-widest"
            >
              {isLogin ? "Need an account? Sign up" : "Already have an account? Login"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
