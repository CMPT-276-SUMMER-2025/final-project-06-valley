// import { BrowserRouter, Routes, Route} from "react-router-dom";
// import About from './pages/About';
// import YourMealPlans from "./pages/YourMealPlans";
// import MealPlanLanding from "./pages/MealPlanLanding";
// import MealPlanOverview from "./pages/MealPlanOverview";
// import Home from './pages/Home';
// import Navbar from "./components/Navbar";
// import ChatBot from "./components/ChatBot";
// import Footer from "./components/Footer";
// import './App.css';


// function App() {
//   return (
//     <div className="app-container">
//       <BrowserRouter>
//         <Navbar/>
//         <Routes>
//           <Route path="/" element={<Home/>}/>
//           <Route path="/about" element={<About/>}/>
//           <Route path="/meal-plan-landing" element={<MealPlanLanding/>}/>
//           <Route path="/your-meal-plans" element={<YourMealPlans/>}/>
//           <Route path="/meal-plan/:name" element={<MealPlanOverview/>}/>
//         </Routes>
//         <ChatBot />
//       </BrowserRouter>
//     </div>
//   )
// }

// export default App


import { BrowserRouter, Routes, Route} from "react-router-dom";
import About from './pages/About';
import YourMealPlans from "./pages/YourMealPlans";
import MealPlanLanding from "./pages/MealPlanLanding";
import MealPlanOverview from "./pages/MealPlanOverview";
import Home from './pages/Home';
import Navbar from "./components/Navbar";
import ChatBot from "./components/ChatBot";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import './App.css';


function App() {
  return (
    <div className="app-container">
      <BrowserRouter>
        <ScrollToTop />
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/meal-plan-landing" element={<MealPlanLanding/>}/>
          <Route path="/your-meal-plans" element={<YourMealPlans/>}/>
          <Route path="/meal-plan/:name" element={<MealPlanOverview/>}/>
        </Routes>
        <ChatBot />
      </BrowserRouter>
    </div>
  )
}

export default App