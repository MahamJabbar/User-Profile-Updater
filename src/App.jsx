import { useTheme } from "./ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import UserProfile from "./components/UserData";

function App() {
  const { darkMode } = useTheme();

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-4 py-12 transition-all duration-500 
      ${darkMode
        ? "bg-gradient-to-br from-gray-900 to-black-500 text-white"
        : "bg-gradient-to-br from-blue-300 to-teal-500 text-indigo-900"
      }`}
    >
      <div className="w-full max-w-md bg-white/30 backdrop-blur rounded-xl shadow-xl p-6 sm:p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">User Profile</h1>
          <ThemeToggle />
        </div>
        <UserProfile />
      </div>
    </div>
  );
}

export default App;
