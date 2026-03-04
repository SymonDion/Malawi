const services = [
{
    name: "Cervical Cancer Screening",
    type: "Screening",
    location: "Available at most District Hospitals",
    description: "VIA, Pap smear and biopsy services.",
    cost: "Mostly free in government facilities"
},
{
    name: "Breast Cancer Screening",
    type: "Screening",
    location: "District and Central Hospitals",
    description: "Clinical breast exam and ultrasound.",
    cost: "Free or small hospital fee"
},
{
    name: "Histopathology Lab - KCH",
    type: "Histopathology",
    location: "Kamuzu Central Hospital - Lilongwe",
    description: "Tissue diagnosis services.",
    cost: "MWK 20,000 - 90,000 (private may vary)"
},
{
    name: "Histopathology Lab - QECH",
    type: "Histopathology",
    location: "Queen Elizabeth Central Hospital - Blantyre",
    description: "Cancer confirmation testing.",
    cost: "Subsidized in public hospital"
},
{
    name: "Oncology Treatment - KCH",
    type: "Treatment",
    location: "Lilongwe",
    description: "Chemotherapy and cancer care.",
    cost: "Depends on treatment plan"
},
{
    name: "Palliative Care - Hospice Malawi",
    type: "Palliative",
    location: "Blantyre and other districts",
    description: "Pain management and supportive care.",
    cost: "Mostly supported by donors"
}
];

// SEARCH FUNCTION
function searchServices() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const resultsDiv = document.getElementById("results");

    resultsDiv.innerHTML = "";

    const filtered = services.filter(service =>
        service.name.toLowerCase().includes(input) ||
        service.type.toLowerCase().includes(input) ||
        service.location.toLowerCase().includes(input)
    );

    if(filtered.length === 0){
        resultsDiv.innerHTML = "<p>No services found. Please try another keyword.</p>";
        return;
    }

    filtered.forEach(service => {
        resultsDiv.innerHTML += `
            <div class="card">
                <h3>${service.name}</h3>
                <p><strong>Type:</strong> ${service.type}</p>
                <p><strong>Location:</strong> ${service.location}</p>
                <p><strong>Description:</strong> ${service.description}</p>
                <p><strong>Estimated Cost:</strong> ${service.cost}</p>
            </div>
        `;
    });
}

// NEAR LOCATION (Simulated District Search)
function nearLocation() {
    const district = prompt("Enter your district (e.g. Lilongwe, Blantyre, Mzuzu):");

    if(!district) return;

    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    const filtered = services.filter(service =>
        service.location.toLowerCase().includes(district.toLowerCase())
    );

    if(filtered.length === 0){
        resultsDiv.innerHTML = "<p>No nearby services found in this district.</p>";
        return;
    }

    filtered.forEach(service => {
        resultsDiv.innerHTML += `
            <div class="card">
                <h3>${service.name}</h3>
                <p><strong>Location:</strong> ${service.location}</p>
                <p>${service.description}</p>
                <p><strong>Cost:</strong> ${service.cost}</p>
            </div>
        `;
    });
}






// Sidebar toggle
function toggleSidebar(){document.getElementById('sidebar').classList.toggle('active');}
// Scroll to section
function scrollToSection(id){document.getElementById(id).scrollIntoView({behavior:'smooth'});}
