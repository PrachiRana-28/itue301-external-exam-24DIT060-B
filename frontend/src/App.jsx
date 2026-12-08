
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import BookParcel from "./pages/BookParcel";
import MyParcels from "./pages/MyParcels";

const AgentPanel = lazy(() => import("./pages/AgentPanel"));

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Navbar />

                <Routes>
                    <Route path="/" element={<Login />} />

                    <Route element={<ProtectedRoute allowedRoles={["customer"]} />}>
                        <Route path="/book" element={<BookParcel />} />
                        <Route path="/my-parcels" element={<MyParcels />} />
                    </Route>

                    <Route element={<ProtectedRoute allowedRoles={["agent"]} />}>
                        <Route
                            path="/agent"
                            element={
                                <Suspense fallback={<div className="page">Loading Agent Panel...</div>}>
                                    <AgentPanel />
                                </Suspense>
                            }
                        />
                    </Route>

                    <Route path="*" element={<h2 className="page">404 - Page Not Found</h2>} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
