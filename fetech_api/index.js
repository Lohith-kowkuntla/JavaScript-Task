import { writeFile } from "fs/promises";

 

async function fetchAndCleanUsers() {
  try {

    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

 
    const cleaned = users.map(u => ({
      id: u.id,
      name: u.name,
      email: u.email
    }));

  
    cleaned.sort((a, b) => a.name.localeCompare(b.name));


    await writeFile("users-clean.json", JSON.stringify(cleaned, null, 2));

    console.log("✔ users-clean.json created successfully!");
  } catch (err) {
    console.error("Error:", err);
  }
}

fetchAndCleanUsers();
