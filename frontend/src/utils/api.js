// Retrieve the backend URL from our environment variables
const API_URL = import.meta.env.VITE_API_URL;

// Reusable function for communicating with our backend
// Define four parameters to simplify API requests
export async function apiRequest(
    endpoint,
    method = 'GET',
    body = null,
    token = null
) {

    // Configure the request headers
    const headers = {
        'Content-Type': 'application/json'
    };

    // Include the JWT when making authenticated requests
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    // Configure the request options
    const options = {
        method,
        headers
    };

    // Include a request body when one is provided
    if (body !== null) {
        options.body = JSON.stringify(body);
    }

    // Combine the backend URL and API endpoint
    const url = `${API_URL}${endpoint}`;

    // Send the request to the backend
    const response = await fetch(url, options);

    // Convert the JSON response into a JS object
    const data = await response.json();

    // Check whether the request failed
    if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
    }

    // Return the response data
    return data;
}
