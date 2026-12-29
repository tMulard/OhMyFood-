import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import {Provider} from "react-redux";
import './index.css'

import Header from './components/Header/Header.jsx'
import App from './pages/App/App.jsx'
import Alafrancaise from './pages/Alafrancaise/Alafrancaise.jsx'
import Lanoteenchantee from './pages/Lanoteenchantee/Lanoteenchantee.jsx'
import Ledelicedessens from './pages/Ledelicedessens/Ledelicedessens.jsx'
import Lapalettedugout from './pages/Lapalettedugout/Lapalettedugout.jsx'
import Footer from "./components/Footer/Footer.jsx";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Provider>
        <Header />
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/alafrancaise" element={<Alafrancaise/>} />
          <Route path="/lanoteenchantee" element={<Lanoteenchantee/>} />
          <Route path="/ledelicedessens" element={<Ledelicedessens/>} />
          <Route path="/lapalettedugout" element={<Lapalettedugout/>} />
        </Routes>
        <Footer />
    </Provider>
    </BrowserRouter>
  </StrictMode>,
)
