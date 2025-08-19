// const BASE_URL = "https://1n4mthnj-7187.inc1.devtunnels.ms/api/Admin";

const BASE_URL = "http://81.0.220.119:9005/api/Admin";


export const loginUser = async (credentials) => {
  try {
    const response = await fetch(`${BASE_URL}/AdminLogin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    const result = await response.json(); 
    return { ...result, ok: response.ok };
  } catch (error) {
    console.error("Login error:", error);
    return { success: false, message: "Network error" };
  }
};


export const generateLicense = async (licenseData) => {
  try {
    const response = await fetch(`${BASE_URL}/GenerateLicense`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(licenseData),
    });

    const result = await response.json(); 
    return { ...result, ok: response.ok };
  } catch (error) {
    console.error("Error generating license:", error);
    return { success: false, message: "Network error" };
  }
};

export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${BASE_URL}/RegisterUser`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const text = await response.text(); 

    let result;
    try {
      result = JSON.parse(text); 
    } catch {
      result = { message: text }; 
    }

    return { ...result, ok: response.ok };
  } catch (error) {
    console.error("Registration Error:", error);
    return { ok: false, message: "Network error" };
  }
};


export const fetchRegisteredUsers = async () => {
  try {
    const response = await fetch(`${BASE_URL}/GetRegisterUser`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const text = await response.text();

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }

    return { data, ok: response.ok };
  } catch (error) {
    console.error("Fetch Users Error:", error);
    return { ok: false, message: "Network error" };
  }
};



export const updateUser = async (user, type) => {
  try {
    const response = await fetch(`${BASE_URL}/UpdateUser/${type}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });

    const data = await response.json();

    return {
      ok: response.ok,
      data,
      message: data?.message || "Update failed.",
    };
  } catch (error) {
    return {
      ok: false,
      message: "Something went wrong while updating user.",
    };
  }
};


export const addProjectSetting = async (userData) => {
  try {
    const response = await fetch(`${BASE_URL}/RegisterCompany`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const text = await response.text(); 

    let result;
    try {
      result = JSON.parse(text); 
    } catch {
      result = { message: text }; 
    }

    return { ...result, ok: response.ok };
  } catch (error) {
    console.error("Error adding project setting:", error);
    return { ok: false, message: "Error adding project setting: " };
  }
};

export const fetchProjectSettings = async () => {
  try {
    const response = await fetch(`${BASE_URL}/GetRegisterCompany`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    return { data, ok: response.ok };
  } catch (error) {
    console.error("Error fetching project settings:", error);
    return { message: "Error found! " + error.message, ok: false };
  }
};

export const updateProjectSetting = async (projectData, type) => {
  try {
   const response = await fetch(`${BASE_URL}/UpdateCompany/${type}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(projectData),
      });
      const data = await response.json();
      return { ok: response.ok, data, message: data?.message || type + " completed" };
  } catch (error) {
    return { ok: false, message: "Error updating project setting: " + error.message };
  }
};