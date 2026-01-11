export default defineNuxtPlugin(() => {
  const api = $fetch.create({
    baseURL: 'http://localhost:5000/api',
    headers: {
      'Content-Type': 'application/json',
    },
    onRequest({ request, options }) {
      const token = useCookie('token').value;
      if (token) {
        options.headers = {
          ...options.headers,
          Authorization: `Bearer ${token}`
        };
      }
    },
    onResponseError({ response }) {
      const toast = useToast();
      
      if (response.status === 401) {
        toast.error('Session expired, please login again');
        const token = useCookie('token');
        token.value = null;
        navigateTo('/login');
      }
      
      if (response._data?.message) {
        toast.error(response._data.message);
      }
    }
  });

  return {
    provide: {
      api
    }
  };
});