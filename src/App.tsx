import { useThemeStore } from "./hooks/useThemeStore";
import NotFound from "./components/layout/NotFound";
function App() {
  const theme = useThemeStore((s) => s.theme);

  return (
    <div className="app" data-theme={theme}>
      start
      <NotFound />
    </div>
  );
}

export default App;
