// SEARCH FUNCTION
function searchServices() {
    let input = document.getElementById("searchInput").value.toLowerCase();

    if(input.includes("screen")) window.location.href="screening.html";
    else if(input.includes("histo")) window.location.href="histopathology.html";
    else if(input.includes("onco")) window.location.href="oncology.html";
    else if(input.includes("palliative")) window.location.href="palliative.html";
    else if(input.includes("education")) window.location.href="education.html";
    else alert("Service not found. Please try again.");
}

// NEAR LOCATION BUTTON
function nearLocation() {
    alert("Nearby services feature coming soon. This will connect to location services.");
}








<div class="cards">

<div class="card" onclick="location.href='screening.html'">
<h3>Screening</h3>
<p>Find cervical, breast and other screening services.</p>
</div>

<div class="card" onclick="location.href='histopathology.html'">
<h3>Histopathology</h3>
<p>Where to send samples and associated costs.</p>
</div>

<div class="card" onclick="location.href='oncology.html'">
<h3>Oncology Treatment</h3>
<p>Hospitals providing cancer treatment.</p>
</div>

<div class="card" onclick="location.href='palliative.html'">
<h3>Palliative Care</h3>
<p>Supportive and rehabilitation care services.</p>
</div>

<div class="card" onclick="location.href='organizations.html'">
<img src="img/images (51).jpeg" width="250px">
    <h3>Organizations</h3>
<p>NGOs and support groups.</p>
</div>

<div class="card" onclick="location.href='costs.html'">
<h3>Costs</h3>
<p>Sample transport and patient travel costs.</p>
</div>

<div class="card" onclick="location.href='education.html'">
<h3>Education</h3>
<p>Learn about cancer and treatment.</p>
</div>

<div class="card" onclick="location.href='navigation.html'">
<h3>Find Navigation</h3>
<p>Get help on where to go and what to do.</p>
</div>

</div>
