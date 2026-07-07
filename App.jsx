import Header from './components/Header';
import HeroSection from './components/HeroSection';
import BottomBar from './components/BottomBar';
import './App.css';
import './queries.css';

export default function App() {
    return (
        <div className="page">
            <Header />
            <HeroSection />
            <BottomBar />
        </div>
    );
}
