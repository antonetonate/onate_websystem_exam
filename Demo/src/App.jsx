import './App.css'
import {NavLink, Outlet} from "react-router-dom"

function App() {

  return (
    <>
      <nav>
        <NavLink to ="/" >dragonball</NavLink>
        <NavLink to="/dattebayo" >Dattebayo</NavLink>
        <NavLink to="/cataas" >Cataas</NavLink>
      </nav>
      <Outlet />
    </>
  )
}

export default App
