import { useThemeStore } from "./hooks/useThemeStore";
import Devlogs from "./features/home/components/Devlogs/Devlogs";

function App() {
  const theme = useThemeStore((s) => s.theme);

  return (
    <div className="app" data-theme={theme}>
      <main className="app__main" data-theme={theme}>
        <Devlogs />
      </main>
    </div>
  );
}

export default App;
