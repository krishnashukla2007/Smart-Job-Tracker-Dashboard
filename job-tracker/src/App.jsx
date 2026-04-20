import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

import Navbar from "./components/Navbar"

import Dashboard from "./pages/Dashboard"
import Applications from "./pages/Applications"
import AddApplication from "./pages/AddApplication"
import Analytics from "./pages/Analytics"

function App() {
    return (
        <BrowserRouter>
            <Navbar/>
            
            <Routes>
                <Route path = "/" element={<Navigate to = "/dashboard" />} />
                <Route path = "/dashboard" element = {<Dashboard />} />
                <Route path = "/applications" element = {<Applications />} />
                <Route path = "/applications/new" element = {<AddApplication />} />
                <Route path = "/applications/:id" element = {<AddApplication />} />
                <Route path = "/analytics" element = {<Analytics />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App