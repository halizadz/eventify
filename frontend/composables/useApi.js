export const useApi = () => {
  const config = useRuntimeConfig();
  const toast = useToast();

  const get = async (url, options = {}) => {
    try {
      const response = await $fetch(url, {
        baseURL: config.public.apiBase,
        ...options
      });
      return response;
    } catch (error) {
      handleError(error);
      throw error;
    }
  };

  const post = async (url, data, options = {}) => {
    try {
      const response = await $fetch(url, {
        method: 'POST',
        body: data,
        baseURL: config.public.apiBase,
        ...options
      });
      return response;
    } catch (error) {
      handleError(error);
      throw error;
    }
  };

  const put = async (url, data, options = {}) => {
    try {
      const response = await $fetch(url, {
        method: 'PUT',
        body: data,
        baseURL: config.public.apiBase,
        ...options
      });
      return response;
    } catch (error) {
      handleError(error);
      throw error;
    }
  };

  const del = async (url, options = {}) => {
    try {
      const response = await $fetch(url, {
        method: 'DELETE',
        baseURL: config.public.apiBase,
        ...options
      });
      return response;
    } catch (error) {
      handleError(error);
      throw error;
    }
  };

  const handleError = (error) => {
    console.error('API Error:', error);
    
    if (error.status === 401) {
      toast.error('Session expired, please login again');
      navigateTo('/login');
    } else if (error.data?.message) {
      toast.error(error.data.message);
    } else {
      toast.error('Terjadi kesalahan. Silakan coba lagi.');
    }
  };

  return {
    get,
    post,
    put,
    del
  };
};

export const useToast = () => {
  const toast = useNuxtApp().$toast;

  return {
    success: (message) => toast && toast.success(message),
    error: (message) => toast && toast.error(message),
    info: (message) => toast && toast.info(message),
    warning: (message) => toast && toast.warning(message)
  };
};