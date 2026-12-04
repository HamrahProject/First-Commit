import { useThemeStore } from "./hooks/useThemeStore";
import Header from "./components/layout/header/Header";
import Contributors from "./features/home/components/Contributors/Contributors";

function App() {
  const theme = useThemeStore((s) => s.theme);

  return (
    <div className="app" data-theme={theme}>
      <Header/>
      <Contributors/>
    </div>
  );
}

export default App;
