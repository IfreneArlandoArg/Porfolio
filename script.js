var now = new Date();
var thisYear = now.getFullYear();

// Footer year
document.getElementById('yr').textContent = thisYear;

// "yearsBuilding": current year minus the start year set in data-since (2020)
var yrs = document.getElementById('yrs');
yrs.textContent = thisYear - Number(yrs.getAttribute('data-since'));
