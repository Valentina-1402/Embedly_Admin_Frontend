import axios from "axios";
import { encrypter, deCrypter } from "../helper/encrypt";
import { headerConfig } from "../headerConfig";
import { getUserFromLocalStorage } from "../helper/localstorage";

// Function to set up Axios interceptors with the provided store
const setupInterceptors = (store) => {
  // console.log({ store });
  // Create Axios instances
  const createInstance = (headers) => {
    return axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL,
      headers,
      responseType: "json",
    });
  };

  // Reusable function for encrypting parameters
  const encryptParams = (params) => {
    // console.log({ params });
    if (params !== undefined) {
      for (const key in params) {
        params[key] = `"${encrypter(params[key])}"`.replace(/^"(.*)"$/, "$1");
      }
    }
    // console.log({ params });
    return params;
  };

  // Request interceptors function
  const requestInterceptor = (
    config,
    needEncryption = false,
    submittingFiles = false
  ) => {
    // console.log(getUserFromLocalStorage());
    const getToken = getUserFromLocalStorage()?.AccessToken;
    config.headers.Authorization = `Bearer ${getToken}`;
    config.headers["Content-Type"] = "application/json";
    config.headers["Accept"] = "application/json";
    // console.log({ config });

    if (submittingFiles) {
      config.headers["Content-Type"] = "multipart/form-data";
    }

    if (needEncryption) {
      // console.log(config.params);
      config.params = encryptParams(config.params);
      config.data = encrypter(config.data);
    } else {
      // Reset the encryption fields if not needed
      // console.log(config.params);
      config.params = config.params; // Adjust as needed
      config.data = config.data; // Adjust as needed
    }

    return config;
  };

  const apiWithToken = createInstance(headerConfig);
  const apiWithTokenNoEncryption = createInstance(headerConfig);
  const apiWithoutToken = createInstance(headerConfig);

  // Set up request interceptors for apiWithToken
  apiWithToken.interceptors.request.use(
    (config) => requestInterceptor(config, true),
    (error) => Promise.reject(error, "axios interceptor")
  );

  apiWithTokenNoEncryption.interceptors.request.use(
    (config) => requestInterceptor(config, false, true),
    (error) => Promise.reject(error, "axios interceptor")
  );

  apiWithoutToken.interceptors.request.use(
    (config) => requestInterceptor(config, true),
    (error) => Promise.reject(error, "axios interceptor")
  );

  const responseInterceptor = (response) => {
    // console.log({ response }, response.data);
    response.data = deCrypter(response.data);

    return response.data;
  };

  // Set up response interceptors for apiWithToken, apiWithTokenNoEncryption, and apiWithoutToken
  apiWithToken.interceptors.response.use(responseInterceptor, (error) =>
    Promise.reject(error)
  );

  apiWithTokenNoEncryption.interceptors.response.use(
    responseInterceptor,
    (error) => Promise.reject(error)
  );

  apiWithoutToken.interceptors.response.use(responseInterceptor, (error) =>
    Promise.reject(error)
  );

  return { apiWithToken, apiWithTokenNoEncryption, apiWithoutToken };
};

export default setupInterceptors;
