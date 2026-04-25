import { Route, Routes } from 'react-router-dom';
import './App.css';
import About from './components/About';
import AllNotes from './components/AllNotes';
import Home from './components/Home';
import Login from './components/Login';
import Navbar from './components/Navbar';
import Notes from "./components/Notes";
import PrivateRoute from "./components/PrivateRoute";
import Signup from './components/Signup';
import NoteState from './context/NoteState';

function App() {
  return (
    <>
      <NoteState>
        <div className="App">
          <Navbar />
          <div className="page-content" >
            <div className="container">
              <Routes>
                <Route path="/" element={
                  <PrivateRoute>
                    <Home />
                  </PrivateRoute>}
                />
                <Route path="/about" element={
                  <PrivateRoute>
                    <About />
                  </PrivateRoute>} />
                <Route
                  path="/notes"
                  element={
                    <PrivateRoute>
                      <Notes />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/allnotes"
                  element={
                    <PrivateRoute>
                      <AllNotes />
                    </PrivateRoute>
                  }
                />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
              </Routes>
            </div>
          </div>
        </div>
      </NoteState>
    </>
  );
}

export default App;
