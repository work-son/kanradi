
fetch('data/stations.json')
  .then(res => res.json())
  .then(stations => {
    const container = document.getElementById('radio-list');
    container.innerHTML = '';
    stations.forEach(st => {
      const div = document.createElement('div');
      div.className = 'station';
      div.innerHTML = `
        <h2>${st.name}</h2>
        <img src="${st.logo}" alt="${st.name} ロゴ"/>
        <p>${st.desc_jp}</p>
        <audio controls src="${st.stream}"></audio>
      `;
      container.appendChild(div);
    });
  });
