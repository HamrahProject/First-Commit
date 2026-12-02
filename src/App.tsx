import { useThemeStore } from "./hooks/useThemeStore";
import Header from "./components/layout/Header";

function App() {
  const theme = useThemeStore((s) => s.theme);

  return (
    <div className="app" data-theme={theme}>
      <Header/>
    </div>
  );
}

export default App;
