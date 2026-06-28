import React from 'react';
import { Layout } from './components/Layout';
import { HomeView } from './views/HomeView';
import { BoothView } from './views/BoothView';
import { EditorView } from './views/EditorView';
import { PreviewView } from './views/PreviewView';
import { GalleryView } from './views/GalleryView';
import { HelpView } from './views/HelpView';
import { ViewType } from './types';

export default function App() {
  const [currentView, setCurrentView] = React.useState<ViewType>('home');
  const [capturedImages, setCapturedImages] = React.useState<string[]>([]);

  const renderView = () => {
    switch (currentView) {
      case 'home': return <HomeView onChangeView={setCurrentView} />;
      case 'booth': return <BoothView onChangeView={setCurrentView} setCapturedImages={setCapturedImages} capturedImages={capturedImages} />;
      case 'editor': return <EditorView onChangeView={setCurrentView} capturedImages={capturedImages} />;
      case 'preview': return <PreviewView onChangeView={setCurrentView} capturedImages={capturedImages} />;
      case 'gallery': return <GalleryView />;
      case 'help': return <HelpView />;
      default: return <HomeView onChangeView={setCurrentView} />;
    }
  };

  return (
    <Layout currentView={currentView} onChangeView={setCurrentView}>
      {renderView()}
    </Layout>
  );
}
