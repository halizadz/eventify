export default defineNuxtRouteMiddleware((to, from) => {
  const auth = useAuth();
  
  // Check auth status on initial load
  auth.checkAuth();
  
  // Protected routes
  const protectedRoutes = ['/dashboard', '/admin'];
  const isProtectedRoute = protectedRoutes.some(route => 
    to.path.startsWith(route)
  );
  
  if (isProtectedRoute && !auth.isAuthenticated.value) {
    return navigateTo('/login');
  }
  
  // Admin routes
  const adminRoutes = ['/admin'];
  const isAdminRoute = adminRoutes.some(route => 
    to.path.startsWith(route)
  );
  
  if (isAdminRoute && !auth.isAdmin.value) {
    return navigateTo('/dashboard');
  }
  
  // Redirect authenticated users away from login/register
  if (['/login', '/register'].includes(to.path) && auth.isAuthenticated.value) {
    if (auth.isAdmin.value) {
      return navigateTo('/admin');
    }
    return navigateTo('/dashboard');
  }
});