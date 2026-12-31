const form = document.getElementById("studentForm");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const data = new FormData(form);

    const student = {
        student_id: data.get("student_id"),
        full_name: data.get("full_name"),
        roll_number: data.get("roll_number"),
        email: data.get("email"),
        phone_number: data.get("phone_number") || null,
        date_of_birth: data.get("date_of_birth") || null,
        gender: data.get("gender") || null,
        department: data.get("department") || null,
        year_of_study: data.get("year_of_study") || null,
        address: data.get("address") || null,
        student_status: data.get("student_status") || "Active"
    };

    try {
        const response = await fetch("http://localhost:3000/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error);
        }

        alert("Student added successfully!");
        form.reset();

    } catch (error) {
        console.error(error);
        alert("Unable to save student: " + error.message);
    }
});