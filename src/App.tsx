import { useThemeStore } from "./hooks/useThemeStore";
import HomePage from "./pages/HomePage/HomePage";
function App() {
  const theme = useThemeStore((s) => s.theme);

  return (
    <div className="app" data-theme={theme}>
      <HomePage />
    </div>
  );
}

export default App;
