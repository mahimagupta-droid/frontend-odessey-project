import Hero from "./components/sections/Hero";
import Learning from "./components/sections/Learning";
import Bugs from "./components/sections/Bugs";
import Deadline from "./components/sections/Deadline";
import Conclusion from "./components/sections/Conclusion";

function App() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Hero />
      <Learning />
      <Bugs />
      <Deadline />
      <Conclusion />
    </div>
  );
}

export default App;