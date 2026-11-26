const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || "/api").replace(/\/+$/, "");

export async function submitForm(endpoint, values) {
  const isFormData = values instanceof FormData;
  const response = await fetch(`${apiBaseUrl}/${endpoint.replace(/^\/+/, "")}`, {
    method: "POST",
    headers: isFormData ? undefined : { "Content-Type": "application/json" },
    body: isFormData ? values : JSON.stringify(values),
  });
  const responseText = await response.text();

  let result;
  try {
    result = JSON.parse(responseText);
  } catch {
    throw new Error(`The server returned an unreadable response (${response.status}).`);
  }

  if (!response.ok || result.success !== true) {
    throw new Error(result.message || `The request failed (${response.status}).`);
  }

  return result;
}
