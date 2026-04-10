import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { userLogout } from '../store/slices/userSlice';

const ProfilePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.user);

  useEffect(() => {
    if (!userInfo) {
      navigate('/login?redirect=profile');
    }
  }, [userInfo, navigate]);

  const logoutHandler = () => {
    dispatch(userLogout());
    navigate('/');
  };

  if (!userInfo) return null;

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-8 text-green-900">My Profile</h1>

      <div className="bg-white shadow-lg rounded-xl p-8 mb-8">
        <div className="flex items-center gap-6 mb-6">
          <div className="w-16 h-16 rounded-full bg-amber-600 flex items-center justify-center text-white text-2xl font-bold">
            {userInfo.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-semibold">{userInfo.name}</h2>
            <p className="text-gray-500">{userInfo.email}</p>
            {userInfo.isAdmin && (
              <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full mt-1 inline-block">
                Admin
              </span>
            )}
          </div>
        </div>

        <button
          onClick={logoutHandler}
          className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>

      <div className="bg-white shadow-lg rounded-xl p-8">
        <h3 className="text-xl font-bold mb-4">My Orders</h3>
        <p className="text-gray-500">
          Order history will appear here once orders are placed.
        </p>
      </div>
    </div>
  );
};

export default ProfilePage;
