import { useThemeStore } from "./hooks/useThemeStore";
import NotFound from "./components/layout/NotFound";
import Header from "./components/layout/header/Header";
import Contributors from "./features/home/components/Contributors/Contributors";
import Starter from "./features/home/components/Starter/Starter";
import Devlogs from "./features/home/components/Devlogs/Devlogs";
import Footer from "./components/layout/Footer";

function App() {
  const theme = useThemeStore((state) => state.theme);

  return (
    <div className="app" data-theme={theme}>
      <NotFound />
      <Header/>
      <Starter/>
      <Contributors/>
      <Devlogs/>
      <Footer/>
    </div>
  );
}

export default App;