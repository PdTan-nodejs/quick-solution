const axios = require("axios");

const GHN_TOKEN = process.env.GHN_TOKEN;

const ghn = axios.create({
  baseURL: "https://online-gateway.ghn.vn/shiip/public-api",
  headers: {
    Token: GHN_TOKEN,
    "Content-Type": "application/json"
  }
});

exports.getProvinces = () =>
  ghn.get("/master-data/province");

exports.getDistricts = (provinceId) =>
  ghn.get("/master-data/district", {
    params: { province_id: provinceId }
  });

exports.getWards = (districtId) =>
  ghn.get("/master-data/ward", {
    params: { district_id: districtId }
  });
