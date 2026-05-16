import { Route, Routes } from "react-router"
import FormPage from "./pages/FormPages"
import HomePage from "./pages/HomePage"

function App() {

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/form" element={<FormPage />} />
    </Routes>
  )
}

export default App
