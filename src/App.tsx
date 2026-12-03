import { useThemeStore } from "./hooks/useThemeStore";
import Contributors from "./features/home/components/Contributors/Contributors"
function App() {
  const theme = useThemeStore((s) => s.theme);

  return (
    <div className="app" data-theme={theme}>
      <Contributors />
    </div>
  );
}

export default App;
