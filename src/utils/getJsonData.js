function getJsonData(filePath) {
  const data = fetch(filePath)
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .catch(error => {
      console.error('Erro ao buscar o JSON:', error);
    });

  return data;
}

export default getJsonData;
