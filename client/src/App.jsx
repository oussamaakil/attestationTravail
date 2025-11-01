import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { checkAuth } from "./store/auth-slice"
import { Route, Routes } from "react-router-dom"
import AuthRegister from "./pages/auth/register"
import AuthLogin from "./pages/auth/login"
import CheckAuth from "./components/commun/CheckAuth"
import AuthLayout from "./components/auth/layout"
import AttesLayout from "./components/attes/layout"
import Attes from "./pages/attes/home"


function App() {
  const { isAuthenticated } = useSelector(state => state.auth)
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(checkAuth())
  }, [dispatch])
  return (
    <div className="flex flex-col overflow-hidden bg-white ">
      <Routes>
        <Route path="/auth" element={
          <CheckAuth isAuthenticated={isAuthenticated} >
            <AuthLayout />
          </CheckAuth>
        }>
          <Route path='login' element={<AuthLogin />} />
          <Route path="register" element={<AuthRegister />} />
        </Route>

        {/* Attestation routes */}
        <Route path="/attes" element={<AttesLayout />}>
          <Route path="home" element={<Attes />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
