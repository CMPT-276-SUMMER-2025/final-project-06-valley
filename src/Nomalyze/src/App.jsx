import { BrowserRouter, Routes, Route} from "react-router-dom"
import YourMealPlans from "./pages/YourMealPlans"
import MealPlanLanding from "./pages/MealPlanLanding"
import MealPlanOverview from "./pages/MealPlanOverview"
import Home from './pages/Home';
import Navbar from "./components/Navbar"
import './App.css'
import AddFoodForm from "./components/AddFoodForm";
import AddFoodMenu from "./components/AddFoodMenu";

function App() {
  return (

    <div className="app-container">
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          {/* <Route path="/about" element={<About/>}/> */} /* for about us page */
          <Route path="/meal-plan-landing" element={<MealPlanLanding/>}/>
          <Route path="/your-meal-plans" element={<YourMealPlans/>}/>
          <Route path="/mealplan/:name" element={<MealPlanOverview/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
