// Pros and cons of visiting each country as a South African.
// Built from a few broad factors plus a hand-written "why go" line for popular places.
// Keys are the country names used by the map (world.json).
window.PROCON = (() => {
  const set = s => new Set(s.split("|"));

  // Why people go: one line per popular destination
  const WHY = {
    "Namibia":"Desert dunes at Sossusvlei, Etosha game drives and empty roads, a self-drive favourite",
    "Botswana":"Okavango Delta and Chobe: some of Africa's best wildlife, with few crowds",
    "Zimbabwe":"Victoria Falls, Hwange and Mana Pools",
    "Zambia":"Victoria Falls from the Zambian side, South Luangwa walking safaris",
    "Mozambique":"Warm Indian Ocean beaches, diving and fresh seafood",
    "Lesotho":"Mountain passes, hiking, pony trekking and winter skiing at Afriski",
    "eSwatini":"Small and easy: game reserves, crafts and mountain scenery a few hours from Joburg",
    "Malawi":"Lake Malawi's beaches and snorkelling, friendly and laid-back",
    "Mauritius":"Beach resorts, good food and simple logistics, ideal for a short break",
    "Seychelles":"Some of the world's most beautiful beaches and granite islands",
    "Madagascar":"Lemurs, baobabs and wildlife found nowhere else",
    "Tanzania":"Serengeti, Kilimanjaro and Zanzibar's beaches",
    "Kenya":"Maasai Mara safaris, the Great Migration and the coast",
    "Rwanda":"Mountain gorilla trekking in a clean, safe, well-run country",
    "Uganda":"Gorillas and chimps for less than in Rwanda, and the source of the Nile",
    "Ethiopia":"Ancient churches at Lalibela, the Simien Mountains and great coffee",
    "Egypt":"Pyramids, Luxor's temples, Nile cruises and Red Sea diving",
    "Morocco":"Marrakech souks, the Sahara and the Atlas Mountains",
    "Tunisia":"Mediterranean beaches, Roman ruins and Sahara film sets",
    "Ghana":"Friendly, English-speaking West Africa: history, music and beaches",
    "Senegal":"Dakar's music and food scene, Gorée Island",
    "Cabo Verde":"Atlantic islands with beaches, hiking and morna music",
    "Angola":"Dramatic, little-visited coast, deserts and waterfalls",
    "Brazil":"Rio, Iguaçu Falls, the Amazon and beaches galore",
    "Argentina":"Patagonia, Buenos Aires, Mendoza wine and great steak",
    "Chile":"Patagonia's Torres del Paine, the Atacama Desert and wine valleys",
    "Peru":"Machu Picchu, the Andes and one of the world's great food scenes",
    "Colombia":"Cartagena, coffee country and the Caribbean coast",
    "Ecuador":"The Galápagos Islands, Andes volcanoes and the Amazon",
    "Bolivia":"Uyuni salt flats and La Paz's altitude",
    "Costa Rica":"Rainforest, volcanoes and wildlife; a top eco-travel spot",
    "Panama":"The canal, San Blas islands and an easy hub for the region",
    "Guatemala":"Mayan ruins at Tikal, volcanoes and Lake Atitlán",
    "Uruguay":"Relaxed beaches and colonial towns",
    "Jamaica":"Beaches, reggae and jerk food",
    "Trinidad and Tobago":"Carnival and quiet Tobago beaches",
    "Barbados":"Caribbean beaches and cricket",
    "Cuba":"Havana's old town, classic cars and music",
    "Russia":"Moscow, St Petersburg and the Trans-Siberian railway",
    "Georgia":"Tbilisi, mountain villages, food and some of the world's oldest wine",
    "Turkey":"Istanbul, Cappadocia's balloons and Mediterranean coast",
    "Thailand":"Beaches, islands, food and great value; easy for first-time Asia trips",
    "Malaysia":"Kuala Lumpur, Langkawi and Borneo, good value and easy to get around",
    "Singapore":"Clean, safe city stopover with world-class food",
    "Philippines":"Thousands of islands: Palawan, diving and beaches",
    "Indonesia":"Bali, Komodo and diving, with lots of variety",
    "Vietnam":"Halong Bay, street food and good value",
    "Cambodia":"Angkor Wat",
    "Laos":"Slow travel along the Mekong, Luang Prabang",
    "Japan":"Food, culture, cherry blossoms and efficient trains",
    "South Korea":"Seoul, food and K-culture",
    "Hong Kong":"City skyline, food and an easy gateway to Asia",
    "Macao":"Casinos and Portuguese-Chinese history next to Hong Kong",
    "India":"Huge variety: Rajasthan, Goa, Kerala and the Taj Mahal",
    "Sri Lanka":"Tea country, beaches, wildlife and ancient cities on one island",
    "Maldives":"Overwater villas and some of the best snorkelling anywhere",
    "Nepal":"Everest and Annapurna treks",
    "Qatar":"Easy stopover on the way to Europe or Asia",
    "United Arab Emirates":"Dubai's shopping and stopovers, desert trips",
    "Jordan":"Petra, Wadi Rum and the Dead Sea",
    "Israel":"Jerusalem's old city and the Dead Sea",
    "Oman":"Mountains, wadis and desert, quieter than its neighbours",
    "Fiji":"South Pacific islands, diving and resorts",
    "United Kingdom":"London, family and friends, the Scottish Highlands",
    "Ireland":"Green countryside, pubs and the Wild Atlantic Way",
    "France":"Paris, Provence and the Riviera",
    "Italy":"Rome, Florence, the Amalfi Coast and food",
    "Spain":"Barcelona, Andalucía and beaches",
    "Portugal":"Lisbon, the Algarve and good value by Western European standards",
    "Greece":"Islands, beaches and ancient history",
    "Germany":"Cities, Christmas markets and castles",
    "Netherlands":"Amsterdam's canals and cycling",
    "Switzerland":"Alps, lakes and scenic trains",
    "United States of America":"New York, national parks and road trips",
    "Canada":"Rockies, Vancouver and Toronto",
    "Australia":"Beaches, the Great Barrier Reef and Sydney; a large South African community",
    "New Zealand":"Spectacular outdoor scenery and adventure sports",
    "Mexico":"Beaches, Mayan ruins and great food",
    "China":"Great Wall, Beijing, Shanghai and huge variety",
  };

  // Rough cost for someone earning rand (daily spend on the ground)
  const PRICEY = set("United Kingdom|Ireland|France|Germany|Netherlands|Belgium|Luxembourg|Switzerland|Austria|Denmark|Sweden|Norway|Finland|Iceland|Italy|Liechtenstein|United States of America|Canada|Australia|New Zealand|Japan|Singapore|Hong Kong|Macao|Israel|United Arab Emirates|Qatar|Kuwait|Bahrain|Seychelles|Maldives|Bahamas|Barbados|St. Kitts and Nevis|Saint Lucia|Antigua and Barb.|Grenada|Dominica|St. Vin. and Gren.|Cook Is.|Niue|Micronesia|Palau|Fiji|Cyprus|South Korea|Taiwan|Uruguay|Costa Rica|Botswana|Rwanda|Bhutan");
  const CHEAP = set("Thailand|Vietnam|Cambodia|Laos|Indonesia|Malaysia|Philippines|India|Nepal|Sri Lanka|Bangladesh|Pakistan|Egypt|Turkey|Georgia|Armenia|Azerbaijan|Morocco|Tunisia|Bolivia|Peru|Colombia|Ecuador|Paraguay|Nicaragua|Guatemala|Honduras|Argentina|Mexico|Kyrgyzstan|Uzbekistan|Tajikistan|Kazakhstan|Moldova|Ukraine|Albania|Serbia|Bosnia and Herz.|Macedonia|Myanmar|Ethiopia|Malawi|Mozambique|Lesotho|Madagascar|Iran");

  // Can drive there from South Africa
  const DRIVE = set("Namibia|Botswana|Zimbabwe|Mozambique|Lesotho|eSwatini|Zambia|Malawi");
  // Currency pegged to the rand, rand accepted
  const RAND = set("Namibia|Lesotho|eSwatini");

  // Known non-stop flights from Johannesburg or Cape Town (routes change; confirm)
  const DIRECT = set("United Kingdom|Germany|Netherlands|France|Switzerland|Portugal|Turkey|Qatar|United Arab Emirates|Ethiopia|Kenya|Nigeria|Ghana|Angola|Zimbabwe|Zambia|Mozambique|Namibia|Botswana|Mauritius|Seychelles|Madagascar|Malawi|Lesotho|eSwatini|Rwanda|Tanzania|Egypt|Dem. Rep. Congo|Australia|Singapore|Brazil|United States of America");

  // English widely spoken
  const ENGLISH = set("United Kingdom|Ireland|United States of America|Canada|Australia|New Zealand|Kenya|Tanzania|Uganda|Zambia|Zimbabwe|Botswana|Namibia|Lesotho|eSwatini|Malawi|Ghana|Nigeria|Gambia|Sierra Leone|Liberia|Rwanda|Mauritius|Seychelles|Singapore|Malaysia|Philippines|India|Sri Lanka|Pakistan|Jamaica|Trinidad and Tobago|Barbados|Bahamas|St. Kitts and Nevis|Saint Lucia|St. Vin. and Gren.|Grenada|Dominica|Antigua and Barb.|Belize|Guyana|Fiji|Samoa|Tonga|Malta|Hong Kong|Cook Is.|Niue|Solomon Is.|Papua New Guinea|Vanuatu|Micronesia|Palau|Marshall Is.|Netherlands|Sweden|Denmark|Norway|Finland|Israel|United Arab Emirates|Qatar|Cyprus|Maldives");
  const LANG = {
    "Mozambique":"Portuguese","Angola":"Portuguese","Brazil":"Portuguese","Cabo Verde":"Portuguese","Guinea-Bissau":"Portuguese","São Tomé and Principe":"Portuguese","Portugal":"Portuguese","Timor-Leste":"Portuguese or Tetum",
    "Argentina":"Spanish","Bolivia":"Spanish","Chile":"Spanish","Colombia":"Spanish","Costa Rica":"Spanish","Cuba":"Spanish","Dominican Rep.":"Spanish","Ecuador":"Spanish","El Salvador":"Spanish","Guatemala":"Spanish","Honduras":"Spanish","Mexico":"Spanish","Nicaragua":"Spanish","Panama":"Spanish","Paraguay":"Spanish","Peru":"Spanish","Uruguay":"Spanish","Venezuela":"Spanish","Spain":"Spanish","Eq. Guinea":"Spanish or French",
    "Senegal":"French","Benin":"French","Togo":"French","Côte d'Ivoire":"French","Guinea":"French","Burkina Faso":"French","Mali":"French","Niger":"French","Gabon":"French","Congo":"French","Dem. Rep. Congo":"French","Cameroon":"French","Central African Rep.":"French","Chad":"French","Madagascar":"French or Malagasy","Comoros":"French or Comorian","Burundi":"French or Kirundi","Djibouti":"French or Arabic","Haiti":"French or Creole","France":"French","Tunisia":"Arabic or French","Morocco":"Arabic or French","Algeria":"Arabic or French",
    "Russia":"Russian","Belarus":"Russian","Kazakhstan":"Russian or Kazakh","Kyrgyzstan":"Russian or Kyrgyz","Tajikistan":"Russian or Tajik","Uzbekistan":"Uzbek or Russian","Mongolia":"Mongolian",
    "China":"Mandarin","Taiwan":"Mandarin","Japan":"Japanese","South Korea":"Korean","Vietnam":"Vietnamese","Thailand":"Thai","Laos":"Lao","Cambodia":"Khmer","Indonesia":"Bahasa Indonesia","Myanmar":"Burmese","Turkey":"Turkish","Iran":"Persian",
    "Egypt":"Arabic","Jordan":"Arabic","Lebanon":"Arabic or French","Saudi Arabia":"Arabic","Oman":"Arabic","Kuwait":"Arabic","Bahrain":"Arabic","Iraq":"Arabic","Sudan":"Arabic","Libya":"Arabic","Mauritania":"Arabic or French","Somalia":"Somali","Ethiopia":"Amharic","Eritrea":"Tigrinya or Arabic",
    "Georgia":"Georgian","Armenia":"Armenian","Azerbaijan":"Azerbaijani","Moldova":"Romanian","Ukraine":"Ukrainian","Italy":"Italian","Germany":"German","Austria":"German","Greece":"Greek","Suriname":"Dutch",
  };

  // South Africa asks for a yellow fever certificate when you return from these
  const YF = set("Angola|Benin|Burkina Faso|Burundi|Cameroon|Central African Rep.|Chad|Congo|Côte d'Ivoire|Dem. Rep. Congo|Eq. Guinea|Ethiopia|Gabon|Gambia|Ghana|Guinea|Guinea-Bissau|Kenya|Liberia|Mali|Mauritania|Niger|Nigeria|Senegal|Sierra Leone|S. Sudan|Sudan|Togo|Uganda|Argentina|Bolivia|Brazil|Colombia|Ecuador|Guyana|Panama|Paraguay|Peru|Suriname|Trinidad and Tobago|Venezuela");

  // Malaria risk in all or part of the country
  const MALARIA = set("Mozambique|Malawi|Zambia|Zimbabwe|Botswana|Namibia|Angola|Tanzania|Kenya|Uganda|Rwanda|Burundi|Madagascar|Comoros|Ethiopia|Dem. Rep. Congo|Congo|Gabon|Cameroon|Nigeria|Ghana|Togo|Benin|Côte d'Ivoire|Senegal|Gambia|Guinea|Guinea-Bissau|Sierra Leone|Liberia|Mali|Burkina Faso|Niger|Chad|Sudan|S. Sudan|Somalia|Eritrea|Djibouti|Central African Rep.|Eq. Guinea|São Tomé and Principe|Mauritania|India|Pakistan|Afghanistan|Bangladesh|Myanmar|Cambodia|Laos|Vietnam|Thailand|Indonesia|Philippines|Papua New Guinea|Solomon Is.|Vanuatu|Brazil|Peru|Colombia|Venezuela|Bolivia|Ecuador|Guyana|Suriname|Honduras|Nicaragua|Guatemala|Panama|Haiti|Dominican Rep.|Yemen|Iran|Nepal|Bhutan|Timor-Leste");

  // Serious security problems: most governments advise against travel to all or much of the country
  const DANGER = set("Russia|Afghanistan|Syria|Yemen|Libya|Somalia|S. Sudan|Sudan|Mali|Burkina Faso|Niger|Central African Rep.|Haiti|Iraq|North Korea|Myanmar|Ukraine|Venezuela|Lebanon|Iran|Israel");

  // Special notes: [pros, cons]
  const EXTRA = {
    "Russia":[[],["Visa and Mastercard cards issued abroad don't work, so bring cash","No flights from Western Europe; you fly via the Gulf or Türkiye"]],
    "Cuba":[[],["Cash-heavy, and cards linked to US banks may fail","Frequent power cuts"]],
    "Zimbabwe":[["Prices in US dollars; rand often accepted near the border"],[]],
    "Mozambique":[[],["Avoid the far north (Cabo Delgado) because of an insurgency"]],
    "Kenya":[[],["Busy Nairobi traffic and petty crime; take normal city care"]],
    "Nigeria":[[],["Security risks in several regions; check advisories"]],
    "Ethiopia":[["Ethiopian Airlines hub: easy onward flights across Africa"],["Conflict in some northern regions; check advisories"]],
    "Turkey":[["Turkish Airlines connects to almost anywhere via Istanbul"],[]],
    "Qatar":[["Free stopover-style entry on Qatar Airways routes"],[]],
    "United Arab Emirates":[["Emirates and Etihad hubs: many onward flights"],[]],
    "Mexico":[["Visa waived if you already hold a valid US, UK, Canada, Japan or Schengen visa"],[]],
    "United States of America":[["Visas, once granted, are often valid for up to 10 years"],["Long wait times for visa interviews in South Africa"]],
    "United Kingdom":[["Long-term visit visas (2, 5 or 10 years) available"],[]],
    "Georgia":[[],["Proof of travel insurance needed at the border"]],
    "Seychelles":[[],["Paid online travel authorisation needed before you fly"]],
    "Thailand":[[],["Visa-free stay length has changed several times; confirm before you book"]],
    "Australia":[["Visitor visa applied for fully online, usually without an interview"],[]],
    "Israel":[[],["Ongoing regional conflict; check advisories before booking"]],
    "Egypt":[[],["Pushy touts at major sites; agree prices first"]],
    "Maldives":[["Free visa on arrival for every nationality"],[]],
    "Rwanda":[[],["Gorilla permits cost about US$1,500"]],
  };
  ["Austria","Belgium","Czechia","Denmark","Estonia","Finland","France","Germany","Greece","Hungary","Iceland","Italy","Latvia","Liechtenstein","Lithuania","Luxembourg","Malta","Netherlands","Norway","Poland","Portugal","Slovakia","Slovenia","Spain","Sweden","Switzerland","Croatia","Bulgaria","Romania"]
    .forEach(n=>{ const e=EXTRA[n]||[[],[]]; e[0].push("One Schengen visa covers 29 European countries"); EXTRA[n]=e; });

  // Approximate time difference from South Africa (UTC+2), where longitude would mislead
  const TZ = {"China":6,"India":3.5,"Nepal":3.75,"Sri Lanka":3.5,"Argentina":-5,"Chile":-5,"Brazil":-5,"Uruguay":-5,"Paraguay":-5,"Russia":"1 hour ahead (Moscow)","United States of America":"6 to 9 hours behind","Canada":"6 to 9 hours behind","Australia":"6 to 8 hours ahead","Indonesia":"5 to 7 hours ahead","Mexico":-8,"Kazakhstan":3,"Mongolia":6,"Spain":-1,"France":-1,"Portugal":-2,"United Kingdom":-2,"Ireland":-2,"Iceland":-2,"Cabo Verde":-3,"Kiribati":"10 to 12 hours ahead","Fiji":10,"New Zealand":10,"Samoa":11,"Tonga":11};

  const JNB = [28.05,-26.2];

  // Raw factors, used by the "rank by my priorities" panel
  const TZHRS = {"Russia":1,"United States of America":7.5,"Canada":7.5,"Australia":7,"Indonesia":6,"Kiribati":11};
  const factors = (name, feature) => {
    let km=null, tz=TZ[name];
    if(feature && window.d3){
      const c=d3.geoCentroid(feature);
      km=d3.geoDistance(JNB,c)*6371;
      if(tz===undefined) tz=Math.round(c[0]/15)-2;
    }
    const tzAbs = typeof tz==="number" ? Math.abs(tz) : (TZHRS[name] ?? null);
    return {km, tzAbs, cheap:CHEAP.has(name), pricey:PRICEY.has(name), english:ENGLISH.has(name),
      direct:DIRECT.has(name), drive:DRIVE.has(name), malaria:MALARIA.has(name), yf:YF.has(name), danger:DANGER.has(name)};
  };

  const fn = function(name, cat, stay, feature){
    const pro=[], con=[];
    // visa
    if(cat==="free") pro.push("No visa: no paperwork or fees before you go");
    if(cat==="voa") { pro.push("No paperwork in advance"); con.push("Visa fee at the border (often in US dollars cash) and possible queues"); }
    if(cat==="ev") { pro.push("Quick online application, no embassy visit"); con.push("Apply and pay online a few days to weeks before you fly"); }
    if(cat==="req") con.push("Full visa application: fees, bank statements, an appointment and weeks of waiting, with some risk of refusal");
    const days = parseInt(stay)||0;
    if(/month|180|183/.test(stay) || days>=90) pro.push(`Long stay allowed (${stay})`);
    else if(days && days<=21) con.push(`Short stay allowed (${stay})`);

    if(WHY[name]) pro.unshift(WHY[name]);
    if(DRIVE.has(name)) pro.push("You can drive there from South Africa");
    if(RAND.has(name)) pro.push("Rand accepted everywhere; local currency is pegged to it");
    if(CHEAP.has(name)) pro.push("Good value: your rands go further than at home");
    if(PRICEY.has(name)) con.push("Expensive for rand earners");
    if(ENGLISH.has(name)) pro.push("English widely spoken");
    else if(LANG[name]) con.push(`Little English outside tourist areas; ${LANG[name]} helps`);

    // distance and flights
    let km=0;
    if(feature && window.d3){ km = Math.round(d3.geoDistance(JNB, d3.geoCentroid(feature))*6371/100)*100; }
    if(DIRECT.has(name)) pro.push("Non-stop flights from Johannesburg or Cape Town");
    if(km && km<2500 && !DRIVE.has(name)) pro.push(`Short trip: about ${km.toLocaleString()} km from Johannesburg`);
    if(km>9000) con.push(`Long-haul: about ${km.toLocaleString()} km from Johannesburg`+(DIRECT.has(name)?"":", usually with a connection"));
    else if(km>4000 && !DIRECT.has(name)) con.push("No non-stop flights; you'll connect via a hub such as Addis Ababa, Nairobi, Dubai, Doha or Istanbul");

    // time zone
    let tz = TZ[name];
    if(tz===undefined && feature && window.d3){ tz = Math.round(d3.geoCentroid(feature)[0]/15) - 2; }
    if(typeof tz==="string") (/^[1-2] /.test(tz)?pro:con).push(`Time difference: ${tz}`);
    else if(typeof tz==="number"){
      const a=Math.abs(tz), h=`${a} hour${a===1?"":"s"} ${tz>0?"ahead":"behind"}`;
      if(a<=2) pro.push(a===0?"Same time zone, no jet lag":`Little jet lag: about ${h}`);
      else if(a>=5) con.push(`Jet lag: about ${h}`);
    }

    // health and safety
    if(YF.has(name)) con.push("Yellow fever vaccine needed: South Africa asks for the certificate when you come home");
    if(MALARIA.has(name)) con.push("Malaria risk in all or part of the country; ask a travel clinic about tablets");
    if(DANGER.has(name)) con.push("Serious security risks: most governments advise against some or all travel");

    const e=EXTRA[name]; if(e){ pro.push(...e[0]); con.push(...e[1]); }
    return {pro, con};
  };
  fn.factors = factors;
  return fn;
})();
