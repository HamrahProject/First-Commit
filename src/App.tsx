import { useThemeStore } from "./hooks/useThemeStore";
import Devlogs from "./features/home/components/Devlogs/Devlogs";
import Footer from "./components/layout/Footer";

function App() {
  const theme = useThemeStore((state) => state.theme);

  return (
    <div className="app" data-theme={theme}>
      <main className="app__main" data-theme={theme}>
        <Devlogs />
      </main>
      <Footer />
    </div>
  );
}

export default App;