import Todolist from "./components/Todolist";

import { themeStore } from "./store/themeStore";

const App = () => {
  const isDark = themeStore((state) => state.isDark);
  return (
    <main className={`min-h-screen h-full ${isDark ? "bg-black" : "bg-white"}`}>
      <Todolist />
    </main>
  );
};

export default App;
