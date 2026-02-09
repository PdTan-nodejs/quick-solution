const ghnService = require("../services/ghn.service");

exports.searchAddress = async (req, res) => {
  const q = req.query.q?.toLowerCase() || "";

  if (!q) return res.json([]);

  const provinces = (await ghnService.getProvinces()).data.data;

  let results = [];

  for (let p of provinces) {
    if (p.ProvinceName.toLowerCase().includes(q)) {
      results.push({
        province: p.ProvinceName,
        district: "",
        ward: ""
      });
    }

    const districts = (await ghnService.getDistricts(p.ProvinceID)).data.data;

    for (let d of districts) {
      if (d.DistrictName.toLowerCase().includes(q)) {
        results.push({
          province: p.ProvinceName,
          district: d.DistrictName,
          ward: ""
        });
      }

      const wards = (await ghnService.getWards(d.DistrictID)).data.data;

      for (let w of wards) {
        if (w.WardName.toLowerCase().includes(q)) {
          results.push({
            province: p.ProvinceName,
            district: d.DistrictName,
            ward: w.WardName
          });
        }
      }
    }
  }

  res.json(results.slice(0, 10));
};
