import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import StoryLibrary from './pages/StoryLibrary';
import StoryDetail from './pages/StoryDetail';
import TimelinePage from './pages/TimelinePage';
import AddMemory from './pages/AddMemory';
import About from './pages/About';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [previousPage, setPreviousPage] = useState('home');
  const [selectedStoryId, setSelectedStoryId] = useState(null);
  const [mapFocusStoryId, setMapFocusStoryId] = useState(null);

  const handleOpenStory = (storyId) => {
    setPreviousPage(activePage === 'detail' ? 'stories' : activePage);
    setSelectedStoryId(storyId);
    setActivePage('detail');
  };

  const handleExploreStoryOnMap = (story) => {
    setMapFocusStoryId(story?.id || null);
    setActivePage('explore');
  };

  const renderPage = () => {
    switch (activePage) {
      case 'detail':
        return (
          <StoryDetail
            storyId={selectedStoryId}
            onBack={() => setActivePage(previousPage || 'stories')}
            onSelectStory={(nextId) => setSelectedStoryId(nextId)}
            onExploreMap={handleExploreStoryOnMap}
          />
        );
      case 'explore':
        return <Explore initialStoryId={mapFocusStoryId} onOpenStory={handleOpenStory} />;
      case 'stories':
        return <StoryLibrary onOpenStory={handleOpenStory} />;
      case 'timeline':
        return <TimelinePage />;
      case 'add':
        return <AddMemory />;
      case 'about':
        return <About />;
      case 'home':
      default:
        return <Home onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0 text-[#1F1B24]">
      <Navbar
        activePage={activePage === 'detail' ? previousPage : activePage}
        onNavigate={(page) => {
          if (page !== 'explore') {
            setMapFocusStoryId(null);
          }
          setActivePage(page);
        }}
      />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={setActivePage} />
    </div>
  );
}