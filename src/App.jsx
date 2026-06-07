import "./App.css";
import Card from "./components/Card";

function App() {
  return (
    <div className="relative min-h-dvh flex items-center justify-center px-4 py-12 overflow-hidden transition-colors duration-500 bg-gradient-to-br from-gray-50 via-purple-50/30 to-pink-50/20 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">

      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-purple-300/20 dark:bg-purple-700/10 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-pink-300/20 dark:bg-pink-700/10 blur-3xl animate-pulse [animation-delay:1s]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-200/10 dark:bg-blue-800/5 blur-3xl animate-pulse [animation-delay:2s]" />

      <Card />
    </div>
  );
}

export default App;
