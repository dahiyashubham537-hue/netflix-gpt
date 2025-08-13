import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { useDispatch } from "react-redux";
const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);
  const handleClick = () => {
    signOut(auth)
      .then(() => {
        navigate("/");
      })
      .catch((error) => {
        navigate("/error");
      });
  };
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName } = user;
        dispatch(addUser({ uid: uid, email: email, displayName: displayName }));
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, [dispatch, navigate]);
  return (
    <div className="absolute w-screen px-4 py-4 z-[10] bg-gradient-to-b from-black flex justify-between items-center ">
      <img
        className="w-44 h-12"
        src="https://www.pngall.com/wp-content/uploads/13/Netflix-Logo-PNG-Clipart.png"
        alt="Logo"
      />
      {user && (
        <div className="flex flex-col items-center p-2">
          <img
            className="h-12 w-12 "
            src="https://th.bing.com/th/id/OIP.kYYbdJhBIh1SEi8MKTPYpgHaHa?w=181&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
          />
          <p>{user?.displayName}</p>
          <button className="cursor-pointer text-white" onClick={handleClick}>
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};
export default Header;
