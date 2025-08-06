export function validateTask(req, res) {
  const { body, params, method } = req;

  if (!body) {
    return "Dados inválidos.";
  }

  const { title, description } = body;
  if (!title || title.trim() === "") {
    return "É necessário ter um título.";
  }

  if (!description || description.trim() === "") {
    return "É necessário ter uma descrição.";
  }

  return null;
}
