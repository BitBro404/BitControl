import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import authRoutes from '../apps/Auth/services/routes/AuthRouter';

const Root = createBrowserRouter([{
    path: '/',
    Component: App,
    exact: true,
    children: [
        ...authRoutes,
    ],
}]);


export default Root;