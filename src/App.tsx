import { StrictMode, useState } from 'react';
import ReadingList from './screens/ReadingList';
import ArticleDetail from './screens/ArticleDetail';
import ReadAloud from './screens/ReadAloud';
import CombinedReport from './screens/CombinedReport';
import CustomArticleEntry from './screens/CustomArticleEntry';
import { Article } from './data/mock';

type Screen = 'list' | 'articleDetail' | 'practiceReport' | 'readAloud' | 'readAloudReport' | 'combinedReport' | 'customArticleEntry';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('list');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [navigationHistory, setNavigationHistory] = useState<Screen[]>([]);
  const [completedTasks, setCompletedTasks] = useState<Record<string, { practice: boolean, readAloud: boolean }>>({});

  const handleMarkCompleted = (type: 'practice' | 'readAloud') => {
    if (selectedArticle) {
      setCompletedTasks(prev => ({
        ...prev,
        [selectedArticle.id]: {
          ...(prev[selectedArticle.id] || { practice: false, readAloud: false }),
          [type]: true
        }
      }));
    }
  };

  const handleNavigate = (screen: string, data?: any) => {
    if (data) {
      setSelectedArticle(data);
    }
    setNavigationHistory(prev => [...prev, currentScreen]);
    setCurrentScreen(screen as Screen);
  };

  const handleBack = () => {
    if (navigationHistory.length > 0) {
      const prev = navigationHistory[navigationHistory.length - 1];
      setNavigationHistory(history => history.slice(0, -1));
      setCurrentScreen(prev);
    } else {
      setCurrentScreen('list');
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'list':
        return <ReadingList onNavigate={handleNavigate} />;
      case 'articleDetail':
        return (
          <ArticleDetail 
            article={selectedArticle!} 
            onNavigate={handleNavigate} 
            onBack={handleBack} 
            hasReport={!!completedTasks[selectedArticle!.id]?.practice || !!completedTasks[selectedArticle!.id]?.readAloud}
            onMarkCompleted={handleMarkCompleted}
          />
        );
      case 'readAloud':
        return <ReadAloud article={selectedArticle!} onNavigate={handleNavigate} onBack={handleBack} />;
      case 'combinedReport':
        return <CombinedReport article={selectedArticle!} onBack={handleBack} />;
      case 'customArticleEntry':
        return <CustomArticleEntry onNavigate={handleNavigate} />;
      default:
        return <ReadingList onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center sm:p-4">
      {/* Container simulating a mobile device for desktop view, but full screen on mobile */}
      <div className="w-full h-[100dvh] sm:h-[844px] sm:w-[390px] sm:rounded-[40px] sm:shadow-2xl sm:border-[8px] sm:border-gray-900 overflow-hidden relative bg-white">
        {/* Simulating phone status bar area for desktop preview */}
        <div className="hidden sm:block absolute top-0 inset-x-0 h-6 bg-transparent z-50 pointer-events-none"></div>
        {renderScreen()}
        {/* Simulating phone bottom indicator */}
        <div className="hidden sm:flex absolute bottom-0 inset-x-0 h-8 items-end justify-center pb-2 bg-transparent z-50 pointer-events-none">
           <div className="w-1/3 h-1 bg-black/20 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
