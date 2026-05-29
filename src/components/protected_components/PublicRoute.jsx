import { Navigate } from 'react-router-dom';

import useAuth from '../../hooks/useAuth';

const PublicRoute = ({ children, redirectTo = '/' }) => {
  const { access_token } = useAuth();

  if (access_token) {
    return <Navigate to={redirectTo} replace />;
  }

  return children;
};

export default PublicRoute;
