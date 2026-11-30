import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ListingsPage from './pages/ListingsPage';
import PropertyDetailsPage from './pages/PropertyDetailsPage';
import AddEditListingPage from './pages/AddEditListingPage';
import UserDashboardPage from './pages/UserDashboardPage';
import AgentDashboardPage from './pages/AgentDashboardPage';
import AboutContactPage from './pages/AboutContactPage';
import CityMap3D from './components/3d/CityMap3D';
import ComparisonModal from './components/ComparisonModal';
import EMICalculatorModal from './components/EMICalculatorModal';
import AuthModal from './components/AuthModal';
import Loader3D from './components/3d/Loader3D';
import { SAMPLE_LISTINGS } from './data/listings';
import { SlidersHorizontal, ArrowRight } from 'lucide-react';

export default function App() {
  // Navigation & Page State
  const [activePage, setActivePage] = useState('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState('prop-jal-01');
  const [initialListingFilters, setInitialListingFilters] = useState({});

  // Global Features & Settings
  const [isNight, setIsNight] = useState(true);
  const [disable3D, setDisable3D] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Persistence State
  const [allListings, setAllListings] = useState(() => {
    const saved = localStorage.getItem('aura_listings');
    return saved ? JSON.parse(saved) : SAMPLE_LISTINGS;
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('aura_favorites');
    return saved ? JSON.parse(saved) : ['prop-jal-01', 'prop-mum-01', 'prop-chd-01'];
  });

  const [comparison, setComparison] = useState(() => {
    const saved = localStorage.getItem('aura_comparison');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('aura_user');
    return saved ? JSON.parse(saved) : {
      id: 'demo-buyer',
      name: 'Aarav Malhotra',
      email: 'aarav.malhotra@gmail.com',
      role: 'user',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    };
  });

  // Modals
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [isEMIModalOpen, setIsEMIModalOpen] = useState(false);
  const [emiPrice, setEmiPrice] = useState(45000000);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('aura_listings', JSON.stringify(allListings));
  }, [allListings]);

  useEffect(() => {
    localStorage.setItem('aura_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('aura_comparison', JSON.stringify(comparison));
  }, [comparison]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('aura_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('aura_user');
    }
  }, [currentUser]);

  // Initial 3D Scene Loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Handlers
  const handleSelectProperty = (id) => {
    setSelectedPropertyId(id);
    setActivePage('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleCompare = (property) => {
    setComparison((prev) => {
      const exists = prev.some((p) => p.id === property.id);
      if (exists) {
        return prev.filter((p) => p.id !== property.id);
      }
      if (prev.length >= 3) {
        alert('You can compare a maximum of 3 properties at once.');
        return prev;
      }
      return [...prev, property];
    });
  };

  const handleRemoveCompare = (id) => {
    setComparison((prev) => prev.filter((p) => p.id !== id));
  };

  const handleOpenEMI = (price = 45000000) => {
    setEmiPrice(price);
    setIsEMIModalOpen(true);
  };

  const handleSearch = (filters) => {
    setInitialListingFilters(filters);
    setActivePage('listings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page, filter = {}) => {
    setInitialListingFilters(filter);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddListing = (newListing) => {
    setAllListings((prev) => [newListing, ...prev]);
  };

  const handleDeleteListing = (id) => {
    setAllListings((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 flex flex-col ${isNight ? 'dark' : ''}`}>
      {/* 3D Initial Loader */}
      {isLoading && <Loader3D text="Initializing 3D Spatial Engine..." />}

      {/* Main Top Navigation */}
      <Navbar
        activePage={activePage}
        setActivePage={(page) => {
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        isNight={isNight}
        setIsNight={setIsNight}
        disable3D={disable3D}
        setDisable3D={setDisable3D}
        favoritesCount={favorites.length}
        comparisonCount={comparison.length}
        onOpenCompare={() => setIsCompareModalOpen(true)}
        onOpenEMI={() => handleOpenEMI()}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={() => setCurrentUser(null)}
      />

      {/* Main View Area */}
      <div className="flex-grow">
        {activePage === 'home' && (
          <HomePage
            onSelectProperty={handleSelectProperty}
            onSearch={handleSearch}
            onNavigate={handleNavigate}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            comparison={comparison}
            onToggleCompare={handleToggleCompare}
            isNight={isNight}
            disable3D={disable3D}
          />
        )}

        {activePage === 'listings' && (
          <ListingsPage
            initialFilters={initialListingFilters}
            onSelectProperty={handleSelectProperty}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            comparison={comparison}
            onToggleCompare={handleToggleCompare}
            isNight={isNight}
            disable3D={disable3D}
          />
        )}

        {activePage === 'details' && (
          <PropertyDetailsPage
            propertyId={selectedPropertyId}
            onBack={() => {
              setActivePage('listings');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectProperty={handleSelectProperty}
            isFavorite={favorites.includes(selectedPropertyId)}
            onToggleFavorite={handleToggleFavorite}
            isCompared={comparison.some((p) => p.id === selectedPropertyId)}
            onToggleCompare={handleToggleCompare}
            onOpenEMI={handleOpenEMI}
            isNight={isNight}
            disable3D={disable3D}
          />
        )}

        {activePage === 'map' && (
          <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <span className="text-primary-400 text-xs font-bold uppercase tracking-wider">Topographic Telemetry</span>
              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-white mt-1">
                Pan-India 3D Spatial Map
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Rotate, navigate city markers, and click on 3D building pins to preview luxury listings.
              </p>
            </div>
            <CityMap3D
              onSelectProperty={handleSelectProperty}
              isNight={isNight}
              disable3D={disable3D}
            />
          </div>
        )}

        {activePage === 'add-listing' && (
          <AddEditListingPage
            onListingCreated={handleAddListing}
            currentUser={currentUser}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'dashboard' && (
          <UserDashboardPage
            currentUser={currentUser}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectProperty={handleSelectProperty}
            comparison={comparison}
            onToggleCompare={handleToggleCompare}
            onNavigate={handleNavigate}
            disable3D={disable3D}
          />
        )}

        {activePage === 'agent-dashboard' && (
          <AgentDashboardPage
            currentUser={currentUser}
            allListings={allListings}
            onDeleteListing={handleDeleteListing}
            onNavigate={handleNavigate}
          />
        )}

        {(activePage === 'about' || activePage === 'contact') && (
          <AboutContactPage />
        )}
      </div>

      {/* Floating Bottom Comparison Drawer (when properties are added) */}
      {comparison.length > 0 && !isCompareModalOpen && (
        <aside 
          aria-label="Comparison dock"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-slate-900/95 backdrop-blur-xl border border-amber-500/40 px-5 py-3 rounded-2xl shadow-gold-glow flex items-center gap-4 animate-in slide-in-from-bottom-6"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <SlidersHorizontal className="w-4 h-4 text-amber-400" />
            <span>Comparing <strong className="text-amber-400">{comparison.length}</strong> of 3 properties</span>
          </div>

          <div className="flex -space-x-2">
            {comparison.map((p) => (
              <img
                key={p.id}
                src={p.images[0]}
                alt={p.title}
                className="w-8 h-8 rounded-full object-cover border-2 border-slate-950"
              />
            ))}
          </div>

          <button
            onClick={() => setIsCompareModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition shadow-sm"
          >
            <span>Compare Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </aside>
      )}

      {/* Modals */}
      <ComparisonModal
        properties={comparison}
        onClose={() => setIsCompareModalOpen(false)}
        onRemove={handleRemoveCompare}
        onSelectProperty={handleSelectProperty}
      />

      {isEMIModalOpen && (
        <EMICalculatorModal
          initialPrice={emiPrice}
          onClose={() => setIsEMIModalOpen(false)}
        />
      )}

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(user) => setCurrentUser(user)}
      />

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
