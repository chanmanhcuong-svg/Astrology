import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { CompatibilityRoute } from '../routes/CompatibilityRoute';
import { DailyRoute } from '../routes/DailyRoute';
import { HomeRoute } from '../routes/HomeRoute';
import { SignRoute } from '../routes/SignRoute';
import { paths } from './paths';

export const router = createBrowserRouter([
  {
    path: paths.home,
    element: <AppLayout />,
    children: [
      { index: true, element: <HomeRoute /> },
      { path: paths.daily.slice(1), element: <DailyRoute /> },
      { path: paths.sign.slice(1), element: <SignRoute /> },
      { path: paths.compatibility.slice(1), element: <CompatibilityRoute /> },
    ],
  },
]);
