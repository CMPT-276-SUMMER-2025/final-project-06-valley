import { BrowserRouter, Routes, Route} from "react-router-dom"
import YourMealPlans from "./pages/YourMealPlans"
import MealPlanLanding from "./pages/MealPlanLanding"
import MealPlanOverview from "./pages/MealPlanOverview"
import Home from './pages/Home';
import Navbar from "./components/Navbar"
import About from './pages/About.jsx'
import './App.css'


function App() {
  return (
    <div className="app-container">
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/meal-plan-landing" element={<MealPlanLanding/>}/>
          <Route path="/meal-plan-landing/your-meal-plans" element={<YourMealPlans/>}/>
          <Route path="/meal-plan/:name" element={<MealPlanOverview/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
