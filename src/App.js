import React from 'react';

import { Routes, Route, Link } from "react-router-dom";
import { PlansPage } from "./pages/PlansPage";
import {PlanDetailsPage} from "./pages/PlanDetailsPage";

const Sidebar = () => (
    <aside className="sidebar">
        <h6>Навигация</h6>
        <Link to="/plans" className="nav-link">🗂️ Планы</Link>
    </aside>
);

export const App = () => (
    <div className="app">
        <header className="app-header">
            <div className="fw-bold fs-5 text-white">🧠 TaskSpace</div>
            <div className="d-flex align-items-center gap-2">
                <button className="btn btn-sm btn-outline-light">Профиль</button>
                <button className="btn btn-sm btn-outline-light">⚙️</button>
            </div>
        </header>
        <div className="app-main">
            <Sidebar/>
            <main className="content">
                <Routes>
                    <Route path="/plans" element={< PlansPage />}/>
                    <Route path="/plans/:id" element={< PlanDetailsPage />}/>
                </Routes>
            </main>
        </div>
    </div>
);

/*
function App() {
  return (
      <AppContainer>
          <MainContent>
              <header className="app-header">
                  <div className="fw-bold fs-5 text-white">🧠 TaskSpace</div>
                  <div className="d-flex align-items-center gap-2">
                      <button className="btn btn-sm btn-outline-light">Профиль</button>
                      <button className="btn btn-sm btn-outline-light">⚙️</button>
                  </div>
              </header>

              <div className="app-main">
                      <PlansPage></PlansPage>
              </div>
          </MainContent>
      </AppContainer>
);
}
*/

export default App;
