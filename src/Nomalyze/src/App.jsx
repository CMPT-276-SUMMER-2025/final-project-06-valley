import { BrowserRouter, Routes, Route} from "react-router-dom"
import YourMealPlans from "./pages/YourMealPlans"
import MealPlanLanding from "./pages/MealPlanLanding"
import MealPlanOverview from "./pages/MealPlanOverview"
import AddFoodMenu from "./components/AddFoodMenu"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MealPlanLanding/>}/>
        <Route path="YourMealPlans" element={<YourMealPlans/>}/>
        <Route path="/mealplan/:name" element={<MealPlanOverview/>}/>
        <Route path="/FoodMenu" element={<AddFoodMenu/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
