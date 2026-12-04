import { useThemeStore } from "./hooks/useThemeStore";
import Header from "./components/layout/header/Header";
import Contributors from "./features/home/components/Contributors/Contributors";
import Devlogs from "./features/home/components/Devlogs/Devlogs";
import Footer from "./components/layout/Footer";

function App() {
  const theme = useThemeStore((state) => state.theme);

  return (
    <div className="app" data-theme={theme}>
      <Header />
      <main className="app" data-theme={theme}>
        <Contributors />
        <Devlogs />
      </main>
      <Footer />
    </div>
  );
}

export default App;