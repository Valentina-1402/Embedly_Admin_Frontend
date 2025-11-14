import { deCrypter, encrypter } from "./encrypt";

// User
export const addUserToLocalStorage = (user) => {
  const encryptedUser = encrypter(user);
  localStorage.setItem("user", encryptedUser);
};

export const getUserFromLocalStorage = () => {
  const result = localStorage.getItem("user");
  const decryptedUser = result ? deCrypter(result) : null;
  // console.log({ decryptedUser });
  return decryptedUser;
};

export const removeUserFromLocalStorage = () => {
  localStorage.removeItem("user");
};

//Otp Status
export const addTokenStatusToLocalStorage = (otpData) => {
  const encryptedUser = encrypter(otpData);
  localStorage.setItem("otpData", encryptedUser);
};

export const getTokenStatusFromLocalStorage = () => {
  const result = localStorage.getItem("otpData");
  const decryptedUser = result ? deCrypter(result) : null;
  // console.log({ decryptedUser });
  return decryptedUser;
};

export const removeTokenStaFromLocalStorage = () => {
  localStorage.removeItem("otpData");
};

// active request
export const addRequestToLocalStorage = (request) => {
  const encryptedrequest = encrypter(request);
  localStorage.setItem("request", encryptedrequest);
};

export const getRequestFromLocalStorage = () => {
  const result = localStorage.getItem("request");
  const decryptedrequest = result ? deCrypter(result) : null;
  // console.log({ decryptedrequest });
  return decryptedrequest;
};

export const removeRequestFromLocalStorage = () => {
  localStorage.removeItem("request");
};