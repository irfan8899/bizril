export const calcDays = (start, end) =>
  Math.max(1, Math.ceil((new Date(end) - new Date(start)) / (1000*60*60*24)));

export const calcMonths = (start, end) => {
  const s = new Date(start), e = new Date(end);
  return Math.max(1, (e.getFullYear()-s.getFullYear())*12 + (e.getMonth()-s.getMonth()) + 1);
};

export const dpPercentByService = (service) => {
  if (service.category === "GEDUNG" && service.name === "Ballroom") return 50;
  if (service.category === "GEDUNG") return 20;
  if (service.category === "OLAHRAGA") return 100;
  if (service.category === "KENDARAAN") return 100;
  if (service.category === "USAHA") return 100;
  if (service.category === "HUNIAN") return 100;
  return 20;
};
