// ===== Handle Soil Form Submission =====
const soilForm = document.getElementById('soilForm');

if(soilForm){
  soilForm.addEventListener('submit', (e)=>{
    e.preventDefault();

    const soilType = document.getElementById('soilType').value;
    const ph = parseFloat(document.getElementById('phValue').value);
    const moisture = parseFloat(document.getElementById('moisture').value);
    const nutrients = document.getElementById('nutrients').value;
    const soilImage = document.getElementById('soilImage').files[0];

    // Save data in localStorage for results page
    const soilData = {
      type: soilType,
      ph,
      moisture,
      nutrients,
      image: soilImage ? URL.createObjectURL(soilImage) : null
    };
    localStorage.setItem('soilData', JSON.stringify(soilData));

    // Navigate to results page
    window.location.href = 'results.html';
  });
}

// ===== Display Results on results.html =====
const resultsDiv = document.getElementById('results');
if(resultsDiv){
  const data = JSON.parse(localStorage.getItem('soilData'));
  if(data){
    const statusText = (data.ph < 5.5 || data.ph > 7.5 || data.moisture < 20 || data.moisture > 80) ? 'Bad' : 'Good';
    const statusClass = statusText === 'Good' ? 'status-good' : 'status-bad';

    resultsDiv.innerHTML = `
       
      <p><strong>Soil Type:</strong> ${data.type}</p>
      <p><strong>pH Value:</strong> ${data.ph}</p>
      <p><strong>Moisture:</strong> ${data.moisture}%</p>
      <p><strong>Nutrients:</strong> ${data.nutrients}</p>
      <p><strong>Status:</strong> <span class="${statusClass}">${statusText}</span></p>
    `;
  } else {
    resultsDiv.innerHTML = '<p>No soil data found.</p>';
  }
}