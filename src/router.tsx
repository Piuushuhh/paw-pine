export { BrowserRouter, Link, NavLink, Route, useNavigate, useParams } from 'react-router-dom';
import { Routes as RouterRoutes, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
export function Routes({children}:{children:ReactNode}) {
 const location=useLocation();
 return <div className="page-transition" key={location.pathname+location.search}><RouterRoutes>{children}</RouterRoutes></div>;
}
