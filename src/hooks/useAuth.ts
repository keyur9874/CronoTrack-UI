// import { useSelector } from 'react-redux';
// import { RootState } from '../store';

// export const useAuth = () => {
//   const auth = useSelector((state: RootState) => state.auth);

//   const hasProjectAccess = (projectId: string, requiredRole?: 'admin' | 'lead') => {
//     if (!auth.user) return false;

//     // Admin users have access to all projects
//     if (auth.user.role === 'admin') return true;

//     // For now, simplified access control
//     // In production, this should check project membership
//     if (requiredRole === 'admin') {
//       return auth.user.role === 'admin';
//     }

//     if (requiredRole === 'lead') {
//       return auth.user.role === 'admin' || auth.user.role === 'lead';
//     }

//     return true;
//   };

//   return {
//     ...auth,
//     hasProjectAccess,
//   };
// };
