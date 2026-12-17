import { createBrowserRouter } from 'react-router-dom'
import App from "../App"
import Dragonball from "../pages/Dragonball/Dragonball"
import Dattebayo from "../pages/Dattebayo/Dattebayo"
import Cataas from '../pages/Cataas/Cataas'

const router = createBrowserRouter( [
    {
        path: '/',
        element: <App/>,
        children: [
            { index: true, element: <Dragonball/> },
            { path: 'dattebayo', element: <Dattebayo/> },
            { path: 'cataas', element: <Cataas/> },
        ]
    }
] )
export default router
