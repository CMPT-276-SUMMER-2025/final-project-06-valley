import { BrowserRouter, Routes, Route} from "react-router-dom"
import YourMealPlans from "./pages/YourMealPlans"
import MealPlanLanding from "./pages/MealPlanLanding"
import MealPlanOverview from "./pages/MealPlanOverview"
import Home from './pages/Home';
import Navbar from "./components/Navbar"
import './App.css'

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
<<<<<<< HEAD
=======

>>>>>>> ff789640e4bc82cdc1a4576ec6313d62796d0c9c
  )
}

export default App