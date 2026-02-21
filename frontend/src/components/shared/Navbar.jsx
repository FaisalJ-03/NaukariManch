// import React from 'react'
// import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
// import { Button } from '../ui/button'
// import { Avatar, AvatarImage } from '../ui/avatar'
// import { LogOut, User2 } from 'lucide-react'
// import { Link, useNavigate } from 'react-router-dom'
// import { useDispatch, useSelector } from 'react-redux'
// import axios from 'axios'
// import { USER_API_END_POINT } from '@/utils/constant'
// import { setUser } from '@/redux/authSlice'
// import { toast } from 'sonner'

// const Navbar = () => {
//     const { user } = useSelector(store => store.auth);
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     const logoutHandler = async () => {
//         try {
//             const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
//             if (res.data.success) {
//                 dispatch(setUser(null));
//                 navigate("/");
//                 toast.success(res.data.message);
//             }
//         } catch (error) {
//             console.log(error);
//             toast.error(error.response.data.message);
//         }
//     }
//     return (
//         <div className='bg-white'>
//             <div className='flex items-center justify-between mx-auto max-w-7xl h-16'>
//                 <div>
//                     <h1 className='text-2xl font-bold'>Naukari<span className='text-[#F83002]'>Manch</span></h1>
//                 </div>
//                 <div className='flex items-center gap-12'>
//                     <ul className='flex font-medium items-center gap-5'>
//                         {
//                             user && user.role === 'recruiter' ? (
//                                 <>
//                                     <li><Link to="/admin/companies">Companies</Link></li>
//                                     <li><Link to="/admin/jobs">Jobs</Link></li>
//                                 </>
//                             ) : (
//                                 <>
//                                     <li><Link to="/">Home</Link></li>
//                                     <li><Link to="/jobs">Jobs</Link></li>
//                                     <li><Link to="/browse">Browse</Link></li>
//                                 </>
//                             )
//                         }


//                     </ul>
//                     {
//                         !user ? (
//                             <div className='flex items-center gap-2'>
//                                 <Link to="/login"><Button variant="outline">Login</Button></Link>
//                                 <Link to="/signup"><Button className="bg-[#6A38C2] hover:bg-[#5b30a6]">Signup</Button></Link>
//                             </div>
//                         ) : (
//                             <Popover>
//                                 <PopoverTrigger asChild>
//                                     <Avatar className="cursor-pointer">
//                                         <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
//                                     </Avatar>
//                                 </PopoverTrigger>
//                                 <PopoverContent className="w-80">
//                                     <div className=''>
//                                         <div className='flex gap-2 space-y-2'>
//                                             <Avatar className="cursor-pointer">
//                                                 <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
//                                             </Avatar>
//                                             <div>
//                                                 <h4 className='font-medium'>{user?.fullname}</h4>
//                                                 <p className='text-sm text-muted-foreground'>{user?.profile?.bio}</p>
//                                             </div>
//                                         </div>
//                                         <div className='flex flex-col my-2 text-gray-600'>
//                                             {
//                                                 user && user.role === 'student' && (
//                                                     <div className='flex w-fit items-center gap-2 cursor-pointer'>
//                                                         <User2 />
//                                                         <Button variant="link"> <Link to="/profile">View Profile</Link></Button>
//                                                     </div>
//                                                 )
//                                             }

//                                             <div className='flex w-fit items-center gap-2 cursor-pointer'>
//                                                 <LogOut />
//                                                 <Button onClick={logoutHandler} variant="link">Logout</Button>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </PopoverContent>
//                             </Popover>
//                         )
//                     }

//                 </div>
//             </div>

//         </div>
//     )
// }

// export default Navbar


// import React from 'react';
// import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
// import { Button } from '../ui/button';
// import { Avatar, AvatarImage } from '../ui/avatar';
// import { LogOut, User2 } from 'lucide-react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import axios from 'axios';
// import { USER_API_END_POINT } from '@/utils/constant';
// import { setUser } from '@/redux/authSlice';
// import { toast } from 'sonner';

// const Navbar = () => {
//   const { user } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const logoutHandler = async () => {
//     try {
//       const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
//       if (res.data.success) {
//         dispatch(setUser(null));
//         navigate('/');
//         toast.success(res.data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.response.data.message);
//     }
//   };

//   return (
//     <div className="bg-[#6A38C2] shadow-md sticky top-0 z-50">
//       <div className="flex items-center justify-between max-w-7xl mx-auto h-16 px-4">
//         <div>
//           <h1 className="text-2xl font-bold text-white">
//             Naukari<span className="text-[#F83002]">Manch</span>
//           </h1>
//         </div>

//         {/* Desktop Navigation */}
//         <div className="hidden md:flex items-center gap-8">
//           <ul className="flex font-medium text-white gap-6">
//             {user && user.role === 'recruiter' ? (
//               <>
//                 <li>
//                   <Link to="/admin/companies" className="hover:text-[#F83002] transition duration-300">Companies</Link>
//                 </li>
//                 <li>
//                   <Link to="/admin/jobs" className="hover:text-[#F83002] transition duration-300">Jobs</Link>
//                 </li>
//               </>
//             ) : (
//               <>
//                 <li>
//                   <Link to="/" className="hover:text-[#F83002] transition duration-300">Home</Link>
//                 </li>
//                 <li>
//                   <Link to="/jobs" className="hover:text-[#F83002] transition duration-300">Jobs</Link>
//                 </li>
//                 <li>
//                   <Link to="/browse" className="hover:text-[#F83002] transition duration-300">Browse</Link>
//                 </li>
//               </>
//             )}
//           </ul>

//           {/* User Account Section */}
//           {!user ? (
//             <div className="flex items-center gap-2">
//               <Link to="/login">
//                 <Button
//                   variant="outline"
//                   className="text-[#6A38C2] border-[#6A38C2] hover:bg-[#6A38C2] hover:text-white transition duration-300"
//                 >
//                   Login
//                 </Button>
//               </Link>
//               <Link to="/signup">
//                 <Button className="bg-[#F83002] text-white hover:bg-[#e63d02] transition duration-300">Signup</Button>
//               </Link>
//             </div>
//           ) : (
//             <Popover>
//               <PopoverTrigger asChild>
//                 <Avatar className="cursor-pointer">
//                   <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
//                 </Avatar>
//               </PopoverTrigger>
//               <PopoverContent className="w-80 bg-white text-black shadow-lg rounded-lg p-4">
//                 <div className="flex gap-4">
//                   <Avatar className="cursor-pointer">
//                     <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
//                   </Avatar>
//                   <div>
//                     <h4 className="font-medium">{user?.fullname}</h4>
//                     <p className="text-sm text-muted-foreground">{user?.profile?.bio}</p>
//                   </div>
//                 </div>
//                 <div className="flex flex-col mt-4 space-y-2 text-gray-600">
//                   {user?.role === 'student' && (
//                     <div className="flex items-center gap-2 cursor-pointer">
//                       <User2 />
//                       <Button variant="link">
//                         <Link to="/profile">View Profile</Link>
//                       </Button>
//                     </div>
//                   )}
//                   <div className="flex items-center gap-2 cursor-pointer" onClick={logoutHandler}>
//                     <LogOut />
//                     <Button variant="link">Logout</Button>
//                   </div>
//                 </div>
//               </PopoverContent>
//             </Popover>
//           )}
//         </div>

//         {/* Mobile Navigation */}
//         <div className="md:hidden flex items-center">
//           <Popover>
//             <PopoverTrigger asChild>
//               <Button variant="outline" className="text-white">
//                 <span className="material-icons">menu</span>
//               </Button>
//             </PopoverTrigger>
//             <PopoverContent className="w-64 bg-white text-black shadow-lg p-4 rounded-lg">
//               <ul className="flex flex-col space-y-4">
//                 {user && user.role === 'recruiter' ? (
//                   <>
//                     <li>
//                       <Link to="/admin/companies" className="hover:text-[#F83002] transition duration-300">Companies</Link>
//                     </li>
//                     <li>
//                       <Link to="/admin/jobs" className="hover:text-[#F83002] transition duration-300">Jobs</Link>
//                     </li>
//                   </>
//                 ) : (
//                   <>
//                     <li>
//                       <Link to="/" className="hover:text-[#F83002] transition duration-300">Home</Link>
//                     </li>
//                     <li>
//                       <Link to="/jobs" className="hover:text-[#F83002] transition duration-300">Jobs</Link>
//                     </li>
//                     <li>
//                       <Link to="/browse" className="hover:text-[#F83002] transition duration-300">Browse</Link>
//                     </li>
//                   </>
//                 )}
//                 {!user ? (
//                   <>
//                     <li>
//                       <Link to="/login">
//                         <Button
//                           variant="outline"
//                           className="w-full text-[#6A38C2] border-[#6A38C2] hover:bg-[#6A38C2] hover:text-white transition duration-300"
//                         >
//                           Login
//                         </Button>
//                       </Link>
//                     </li>
//                     <li>
//                       <Link to="/signup">
//                         <Button className="w-full bg-[#F83002] text-white hover:bg-[#e63d02] transition duration-300">Signup</Button>
//                       </Link>
//                     </li>
//                   </>
//                 ) : (
//                   <li>
//                     <div className="flex items-center gap-2 cursor-pointer" onClick={logoutHandler}>
//                       <LogOut />
//                       <Button variant="link">Logout</Button>
//                     </div>
//                   </li>
//                 )}
//               </ul>
//             </PopoverContent>
//           </Popover>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


import React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Button } from '../ui/button';
import { Avatar, AvatarImage } from '../ui/avatar';
import { LogOut, User2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { USER_API_END_POINT } from '@/utils/constant';
import { setUser } from '@/redux/authSlice';
import { toast } from 'sonner';

// ✅ Correct image import
import HandshakeImage from '../../assets/Handshake.png';


const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate('/');
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || 'Logout failed');
    }
  };

  return (
    <div className="bg-[#6A38C2] shadow-md sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto h-16 px-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            {/* ✅ Display logo image */}
            <img src={HandshakeImage} alt="NaukariManch Logo" className="w-8 h-8" />
            Naukari<span className="text-[#F83002]">Manch</span>
          </h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex font-medium text-white gap-6">
            {user && user.role === 'recruiter' ? (
              <>
                <li>
                  <Link to="/admin/companies" className="hover:text-[#F83002] transition duration-300">Companies</Link>
                </li>
                <li>
                  <Link to="/admin/jobs" className="hover:text-[#F83002] transition duration-300">Jobs</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/" className="hover:text-[#F83002] transition duration-300">Home</Link>
                </li>
                <li>
                  <Link to="/jobs" className="hover:text-[#F83002] transition duration-300">Jobs</Link>
                </li>
                <li>
                  <Link to="/browse" className="hover:text-[#F83002] transition duration-300">Browse</Link>
                </li>
              </>
            )}
          </ul>

          {/* User Section */}
          {!user ? (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button
                  variant="outline"
                  className="text-[#6A38C2] border-[#6A38C2] hover:bg-[#6A38C2] hover:text-white transition duration-300"
                >
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-[#F83002] text-white hover:bg-[#e63d02] transition duration-300">Signup</Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer">
                  <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="w-80 bg-white text-black shadow-lg rounded-lg p-4">
                <div className="flex gap-4">
                  <Avatar>
                    <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
                  </Avatar>
                  <div>
                    <h4 className="font-medium">{user?.fullname}</h4>
                    <p className="text-sm text-muted-foreground">{user?.profile?.bio}</p>
                  </div>
                </div>
                <div className="flex flex-col mt-4 space-y-2 text-gray-600">
                  {user?.role === 'student' && (
                    <div className="flex items-center gap-2 cursor-pointer">
                      <User2 />
                      <Button variant="link">
                        <Link to="/profile">View Profile</Link>
                      </Button>
                    </div>
                  )}
                  <div className="flex items-center gap-2 cursor-pointer" onClick={logoutHandler}>
                    <LogOut />
                    <Button variant="link">Logout</Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="text-white">
                <span className="material-icons">menu</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64 bg-white text-black shadow-lg p-4 rounded-lg">
              <ul className="flex flex-col space-y-4">
                {user && user.role === 'recruiter' ? (
                  <>
                    <li>
                      <Link to="/admin/companies" className="hover:text-[#F83002] transition duration-300">Companies</Link>
                    </li>
                    <li>
                      <Link to="/admin/jobs" className="hover:text-[#F83002] transition duration-300">Jobs</Link>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <Link to="/" className="hover:text-[#F83002] transition duration-300">Home</Link>
                    </li>
                    <li>
                      <Link to="/jobs" className="hover:text-[#F83002] transition duration-300">Jobs</Link>
                    </li>
                    <li>
                      <Link to="/browse" className="hover:text-[#F83002] transition duration-300">Browse</Link>
                    </li>
                  </>
                )}
                {!user ? (
                  <>
                    <li>
                      <Link to="/login">
                        <Button
                          variant="outline"
                          className="w-full text-[#6A38C2] border-[#6A38C2] hover:bg-[#6A38C2] hover:text-white transition duration-300"
                        >
                          Login
                        </Button>
                      </Link>
                    </li>
                    <li>
                      <Link to="/signup">
                        <Button className="w-full bg-[#F83002] text-white hover:bg-[#e63d02] transition duration-300">Signup</Button>
                      </Link>
                    </li>
                  </>
                ) : (
                  <li>
                    <div className="flex items-center gap-2 cursor-pointer" onClick={logoutHandler}>
                      <LogOut />
                      <Button variant="link">Logout</Button>
                    </div>
                  </li>
                )}
              </ul>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
