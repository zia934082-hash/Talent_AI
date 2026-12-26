export const apiRequest = async (path, options = {}) => {
  let response;
  try {
    response = await fetch(path, {
      ...options,
      credentials: "include",
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });
  } catch (error) {
    throw new Error(
      `Cannot connect to the API. Start MongoDB and the server, then try again. ${error.message}`,
      { cause: error }
    );
  }

  const body = await response.text();
  if (!body.trim()) {
    throw new Error(
      `The API returned an empty response (HTTP ${response.status}). Check that the server is running and connected to MongoDB.`
    );
  }

  let data;
  try {
    data = JSON.parse(body);
  } catch {
    throw new Error(
      `The API returned an invalid response (HTTP ${response.status}). Check that the server is running and connected to MongoDB.`
    );
  }

  if (!response.ok || data.success === false) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data;
};
