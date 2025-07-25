import { BrowserRouter, Routes, Route} from "react-router-dom"
import YourMealPlans from "./pages/YourMealPlans"
import MealPlanLanding from "./pages/MealPlanLanding"
import MealPlanOverview from "./pages/MealPlanOverview"
import Home from './pages/Home';

function App() {
  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MealPlanLanding/>}/>
        <Route path="YourMealPlans" element={<YourMealPlans/>}/>
        <Route path="/mealplan/:name" element={<MealPlanOverview/>}/>
      </Routes>
    </BrowserRouter>

    <Home />
  )
}

export default App
