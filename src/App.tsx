import { useThemeStore } from "./hooks/useThemeStore";

function App() {
  const theme = useThemeStore((s) => s.theme);

  return (
    <div className="app" data-theme={theme}>
      start
    </div>
  );
}

export default App;
