import { Navigate } from "react-router-dom";
import { auth } from "../firebase";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";


const ProtectedRoute = ({children}) => {


const [user,setUser] = useState(null);
const [loading,setLoading] = useState(true);



useEffect(()=>{


const unsubscribe = onAuthStateChanged(
auth,
(currentUser)=>{

setUser(currentUser);
setLoading(false);

}

);


return unsubscribe;


},[]);



if(loading){

return (
<div className="text-white text-center mt-10">
Loading...
</div>
);

}



if(!user){

return <Navigate to="/" />;

}



return children;


};


export default ProtectedRoute;