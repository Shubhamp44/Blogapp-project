import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function Protected({ children, authentication = true }) {
  const navigate = useNavigate();
  const [loader, setLoader] = useState(true);
  const authStatus = useSelector((state) => state.auth.status);

  useEffect(() => {
    // Case 1: अगर authentication required है और user logged in नहीं है
    if (authentication && !authStatus) {
      navigate("/login");
    }
    // Case 2: अगर authentication required नहीं है और user पहले से logged in है
    else if (!authentication && authStatus) {
      navigate("/");
    }

    setLoader(false);
  }, [authStatus, navigate, authentication]);

  return loader ? <h1>Loading....</h1> : <>{children}</>;
}
