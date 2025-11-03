import './App.css';
import './index.css';
import Navigation from './components/Navigation.jsx';
import Sidebar from './components/Sidebar.jsx';
import MobileHomeBar from './components/MobileHomeBar.jsx'; // new
import { Outlet } from 'react-router-dom';

function App() {
  return (
    <div className="max-w-7xl mx-auto">
      <Navigation />

      {/* Desktop layout */}
      <div className="hidden sm:flex">
        <Sidebar />
        <main className="flex-1 p-3">
          <Outlet />
        </main>
      </div>

      {/* Mobile layout */}
      <div className="flex flex-col sm:hidden">
        <main className="flex-1 p-3">
          <Outlet />
        </main>
        <MobileHomeBar /> {/* bottom nav bar */}
      </div>
    </div>
  );
}

export default App;
