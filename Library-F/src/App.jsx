import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Login from "./Login";
import Signup from "./Signup";
import Library from "./Library";

function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("username")
    );

    return (
        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={
                        isLoggedIn
                            ? <Navigate to="/library" />
                            : <Login setIsLoggedIn={setIsLoggedIn} />
                    }
                />

                <Route
                    path="/signup"
                    element={<Signup />}
                />

                <Route
                    path="/library"
                    element={
                        isLoggedIn
                            ? <Library />
                            : <Navigate to="/" />
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;