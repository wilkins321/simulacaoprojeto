  const participantes = [
      'Wilkins Lacerda - Produção',
      'Alana Mangiere - Administrativo',
      'Maize Costa - coordenação',
      'Pedro Souza - Segurança',
      'Pedro Rocha - Operações'
    ];

    function buscarParticipantes() {
      const termo = document.getElementById('busca').value.toLowerCase();
      const lista = document.getElementById('listaParticipantes');
      lista.innerHTML = '';

      participantes
        .filter(p => p.toLowerCase().includes(termo))
        .forEach(p => {
          const div = document.createElement('div');
          div.innerHTML = `<input type="checkbox"> ${p}`;
          lista.appendChild(div);
        });
    }

    function registrarTreinamento() {
      alert('Treinamento registrado com sucesso!');
    }