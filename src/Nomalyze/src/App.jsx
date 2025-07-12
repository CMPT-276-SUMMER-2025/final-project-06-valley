import { BrowserRouter, Routes, Route} from "react-router-dom"
import YourMealPlans from "./pages/YourMealPlans"
import MealPlanLanding from "./pages/MealPlanLanding"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MealPlanLanding/>}/>
        <Route path="YourMealPlans" element={<YourMealPlans/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
