import { Navigate, useLocation } from "react-router";
import AuthContext from "../provider/AuthContext";
import { use } from "react";
import Loader from "../components/Shared/Loader";


const PrivateRoute = ({ children }) => {
    const { user, loading } = use(AuthContext);
    const location = useLocation();
    
    if(loading){
        return <Loader></Loader>
    }

    if(!user){
        return <Navigate to="/sign-in" state={location.pathname}></Navigate>
    }

    return children;
};

export default PrivateRoute;