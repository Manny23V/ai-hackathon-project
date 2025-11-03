import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Homepage from './pages/Homepage.jsx';
import ChallengesPage from './pages/ChallengesPage.jsx';
import QuizzesPage from './pages/QuizzesPage.jsx';
import Leaderboard from './pages/Leaderboard.jsx';
import Savings from './pages/Savings.jsx';
import LoginForm from './components/LoginForm.jsx';
import SignupForm from './components/SignupForm.jsx';
import ForgotPasswordForm from './components/ForgotPasswordForm.jsx';
import ResetPasswordForm from './components/ResetPasswordForm.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import AIChat from './pages/AIChat.jsx';
import FriendsPage from './pages/Friends.jsx';
import BuyStocksPage from './pages/BuyStocksPage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<Homepage />}/>
            <Route path="challenges" element={<ChallengesPage />}/>
            <Route path="quizzes" element={<QuizzesPage />}/>
            <Route path="leaderboard" element={<Leaderboard />}/>
            <Route path="savings" element={<Savings />}/>
            <Route path="login" element={<LoginForm />}/>
            <Route path="signup" element={<SignupForm />}/>
            <Route path="forgotpass" element={<ForgotPasswordForm />}/>
            <Route path="reset-password" element={<ResetPasswordForm />}/>
            <Route path="assistant" element={<AIChat />}/>
            <Route path="friends" element={<FriendsPage />}/>
            <Route path="buy" element={<BuyStocksPage />}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
)
