const paginaInicial = (req, res) => {
  res.render("index");
  return;
};

const trataPost = (req, res) => {
  res.send(req.body);
  return;
};

export default { paginaInicial, trataPost };
