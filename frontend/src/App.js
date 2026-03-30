import "@/App.css";
import { ThemeProvider } from "./components/ThemeProvider";
import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import ProfessionalSection from "./components/ProfessionalSection";
import PersonalSection from "./components/PersonalSection";
import AILearningSection from "./components/AILearningSection";
import SportsSection from "./components/SportsSection";
import ContactSection from "./components/ContactSection";

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <main>
          <HeroSection />
          <ProfessionalSection />
          <PersonalSection />
          <AILearningSection />
          <SportsSection />
          <ContactSection />
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
