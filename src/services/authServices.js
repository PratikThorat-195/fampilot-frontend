
import axios from 'axios';

// Base URL of our Spring Boot authentication APIs.
const API_URL = 'http://localhost:8080/api/auth';

// Create one reusable Axios instance for authentication requests.
const authApi = axios.create({
    baseURL: API_URL,

    // Allow the browser to send and receive session cookies.
    withCredentials: true,

    // Allow Axios to send the CSRF cookie value in the request header.
    withXSRFToken: true,

    // Spring Security CSRF cookie name.
    xsrfCookieName: 'XSRF-TOKEN',

    // Spring Security CSRF request header name.
    xsrfHeaderName: 'X-XSRF-TOKEN',

    // Our backend expects JSON request and response bodies.
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

// Retrieve a CSRF token before sending protected POST requests.
export const getCsrfToken = () => {
    return authApi.get('/csrf');
};

// Register a new FamPilot user.
export const registerUser = async (registrationData) => {

    // First, request a fresh CSRF token.
    await getCsrfToken();

    // Then submit the registration details.
    return authApi.post('/register', registrationData);
};

// Authenticate an existing FamPilot user.
export const loginUser = async (loginData) => {

    // First, retrieve a fresh CSRF token.
    await getCsrfToken();

    // Then submit email and password for authentication.
    return authApi.post('/login', loginData);
};

// Export the Axios instance for future authentication operations.
export default authApi;
