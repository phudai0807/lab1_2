const API_BASE_URL = "http://localhost:8080";

function fetchModel(url) {
  return new Promise(function (resolve, reject) {
    fetch(`${API_BASE_URL}${url}`, {
      method: "GET",
      mode: "cors", 
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          reject(new Error(`HTTP error! status: ${response.status}`));
        }
        return response.json();
      })
      .then((data) => {
        resolve({ data: data });
      })
      .catch((error) => {
        console.error("Fetch error:", error);
        reject(error);
      });
  });
}

export default fetchModel;
