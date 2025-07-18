import { BrowserRouter, Routes, Route} from "react-router-dom";
import MealPlanLanding from "./pages/MealPlanLanding";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<MealPlanLanding/>}/>
        <Route path="MealPlanLanding" element={<MealPlanLanding/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App