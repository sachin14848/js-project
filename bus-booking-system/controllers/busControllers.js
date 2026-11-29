const createBus = (req, res) => {
  const { busNumber, route, capacity } = req.body;
  // Here you would typically call a service to handle the bus creation logic
  res.send(`Bus created with number ${busNumber}, route ${route}, and capacity ${capacity}`);
};

module.exports = {
  createBus,
};