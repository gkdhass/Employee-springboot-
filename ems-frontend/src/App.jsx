import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import HeaderComponent from './component/HeaderComponent';
import FooterComponent from './component/FooterComponent';
import ListEmployeeComponent from './component/ListEmployeeComponent';
import EmployeeComponent from './component/EmployeeComponent';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        <HeaderComponent />

        <main className="main-content">
          <Routes>

            <Route
              path="/"
              element={<ListEmployeeComponent />}
            />

            <Route
              path="/add-employee"
              element={<EmployeeComponent />}
            />

            <Route
              path="/edit-employee/:id"
              element={<EmployeeComponent />}
            />

          </Routes>
        </main>

        <FooterComponent />

      </div>
    </BrowserRouter>
  );
}

export default App;