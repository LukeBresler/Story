// Rough return economy airfare estimates in rand, from Johannesburg (O.R. Tambo) and Cape Town.
// NOT live prices. A distance model calibrated by hand against typical fares on major routes
// (e.g. JNB–London, JNB–Dubai, JNB–Nairobi, JNB–Bangkok, JNB–Sydney), with a premium for routes that
// usually cost more per km: thin regional African routes, small islands and remote Pacific places.
window.FARE = (() => {
  const set = s => new Set(s.split("|"));
  const JNB = [28.05,-26.2];
  // Cape Town ⇄ Johannesburg return, low-cost to full-service (economy)
  const DOMESTIC = [1800, 3200];

  // International routes flown non-stop from Cape Town (routes change; confirm)
  const CPT_DIRECT = set("United Kingdom|Germany|Netherlands|France|Switzerland|Qatar|United Arab Emirates|Turkey|Ethiopia|Kenya|Namibia|Mauritius|United States of America|Zimbabwe");

  const GULF = set("Qatar|United Arab Emirates|Bahrain|Kuwait|Oman|Saudi Arabia");
  const BIGHUB = set("United Kingdom|Germany|Netherlands|France|Switzerland|Turkey|Singapore|Hong Kong|Thailand|United States of America|Brazil|Portugal|Egypt|India|Malaysia");
  const ISLAND = set("Seychelles|Maldives|Comoros|Cabo Verde|São Tomé and Principe|Madagascar|Sri Lanka|Mauritius|Bahamas|Barbados|Jamaica|Trinidad and Tobago|Cuba|Haiti|Dominican Rep.|St. Kitts and Nevis|Saint Lucia|St. Vin. and Gren.|Grenada|Dominica|Antigua and Barb.");
  const PACIFIC = set("Fiji|Vanuatu|Samoa|Tonga|Micronesia|Palau|Cook Is.|Niue|Solomon Is.|Papua New Guinea|Marshall Is.|Nauru|Kiribati|Timor-Leste|New Zealand");
  const RISKY = set("Afghanistan|Syria|Yemen|Libya|Somalia|S. Sudan|Sudan|Central African Rep.|North Korea|Iraq|Iran|Venezuela|Haiti");

  function premium(name, c){
    if (GULF.has(name)) return 0.95;
    if (PACIFIC.has(name)) return 1.45;
    if (RISKY.has(name)) return 1.4;
    let p = 1;
    const [lon, lat] = c;
    const africa = lon > -26 && lon < 52 && lat > -36 && lat < 38;
    if (africa) p = lat > 20 ? 1.15 : (lon < 20 && lat > -12) ? 1.5 : 1.35;  // west & central Africa cost most per km; north Africa less
    else if (name === "Australia") p = 1.25;
    else if (lon < -30 && lat > 7 && lat < 33) p = 1.2;         // Central America, Caribbean, Mexico
    else if (lat > 37 && lon > 40 && lon < 90) p = 1.15;        // Central Asia
    if (ISLAND.has(name)) p *= 1.2;
    if (BIGHUB.has(name)) p *= 0.92;
    return p;
  }
  const r500 = x => Math.round(x / 500) * 500;

  return function(name, feature){
    if (!feature || !window.d3) return null;
    const c = d3.geoCentroid(feature);
    const km = d3.geoDistance(JNB, c) * 6371;
    const mid = (2500 + 1.25 * km) * premium(name, c);
    const jnb = [r500(mid * 0.8), r500(mid * 1.3)];
    const viaJnb = [jnb[0] + DOMESTIC[0], jnb[1] + DOMESTIC[1]];
    const cptDirect = CPT_DIRECT.has(name);
    return { mid, jnb, domestic: DOMESTIC, viaJnb, cptDirect, cpt: cptDirect ? [r500(jnb[0]*1.03), r500(jnb[1]*1.05)] : null };
  };
})();
