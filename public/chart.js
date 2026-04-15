const ctx = document.getElementById('chart');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: Object.keys(subjectStats),
    datasets: [{
      label: 'Počet hlasů',
      data: Object.values(subjectStats),
      borderWidth: 3,
      backgroundColor: 'rgba(120, 168, 65, 0.5)', 
      borderColor: 'rgb(35, 117, 35)' 
    }]
  }
});