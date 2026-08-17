// Complete US Presidents Dataset (1 - 46)
// Schema: number, president_name, presidency_start_time, presidency_end_time, total_terms, unexpected_event, historical_events

const PRESIDENTS_RAW = [
  {
    number: 1,
    president_name: "George Washington",
    presidency_start_time: "1789-04-30",
    presidency_end_time: "1797-03-04",
    total_terms: 2,
    unexpected_event: null,
    historical_events: [
      "Establishment of the federal judiciary & cabinet system",
      "Whiskey Rebellion",
      "Residence Act (founding of Washington D.C.)",
      "Jay Treaty"
    ]
  },
  {
    number: 2,
    president_name: "John Adams",
    presidency_start_time: "1797-03-04",
    presidency_end_time: "1801-03-04",
    total_terms: 1,
    unexpected_event: null,
    historical_events: [
      "XYZ Affair",
      "Quasi-War with France",
      "Alien and Sedition Acts",
      "Establishment of the US Navy"
    ]
  },
  {
    number: 3,
    president_name: "Thomas Jefferson",
    presidency_start_time: "1801-03-04",
    presidency_end_time: "1809-03-04",
    total_terms: 2,
    unexpected_event: null,
    historical_events: [
      "Louisiana Purchase (1803)",
      "Lewis and Clark Expedition",
      "Embargo Act of 1807",
      "Marbury v. Madison landmark ruling"
    ]
  },
  {
    number: 4,
    president_name: "James Madison",
    presidency_start_time: "1809-03-04",
    presidency_end_time: "1817-03-04",
    total_terms: 2,
    unexpected_event: null,
    historical_events: [
      "War of 1812 against Great Britain",
      "Burning of Washington D.C. (1814)",
      "Treaty of Ghent",
      "Chartering of the Second Bank of the United States"
    ]
  },
  {
    number: 5,
    president_name: "James Monroe",
    presidency_start_time: "1817-03-04",
    presidency_end_time: "1825-03-04",
    total_terms: 2,
    unexpected_event: null,
    historical_events: [
      "Era of Good Feelings",
      "Missouri Compromise of 1820",
      "Monroe Doctrine (1823)",
      "Acquisition of Florida (Adams-Onís Treaty)"
    ]
  },
  {
    number: 6,
    president_name: "John Quincy Adams",
    presidency_start_time: "1825-03-04",
    presidency_end_time: "1829-03-04",
    total_terms: 1,
    unexpected_event: null,
    historical_events: [
      "Construction of the Chesapeake & Ohio Canal",
      "Tariff of 1828 (Tariff of Abominations)",
      "Expansion of national university & infrastructure vision"
    ]
  },
  {
    number: 7,
    president_name: "Andrew Jackson",
    presidency_start_time: "1829-03-04",
    presidency_end_time: "1837-03-04",
    total_terms: 2,
    unexpected_event: null,
    historical_events: [
      "Nullification Crisis",
      "Indian Removal Act & Trail of Tears",
      "Bank War & veto of Second National Bank charter",
      "Rise of Jacksonian Democracy"
    ]
  },
  {
    number: 8,
    president_name: "Martin Van Buren",
    presidency_start_time: "1837-03-04",
    presidency_end_time: "1841-03-04",
    total_terms: 1,
    unexpected_event: null,
    historical_events: [
      "Panic of 1837 financial depression",
      "Establishment of Independent Treasury System",
      "Continuation of Second Seminole War"
    ]
  },
  {
    number: 9,
    president_name: "William Henry Harrison",
    presidency_start_time: "1841-03-04",
    presidency_end_time: "1841-04-04",
    total_terms: 1,
    unexpected_event: "Died in office (pneumonia, 31 days into presidency)",
    historical_events: [
      "Shortest presidency in US history",
      "First sitting US president to die in office"
    ]
  },
  {
    number: 10,
    president_name: "John Tyler",
    presidency_start_time: "1841-04-04",
    presidency_end_time: "1845-03-04",
    total_terms: 1,
    unexpected_event: "Succeeded upon death of William Henry Harrison",
    historical_events: [
      "Annexation of Texas (1845)",
      "Webster-Ashburton Treaty",
      "Establishment of presidential succession precedent"
    ]
  },
  {
    number: 11,
    president_name: "James K. Polk",
    presidency_start_time: "1845-03-04",
    presidency_end_time: "1849-03-04",
    total_terms: 1,
    unexpected_event: null,
    historical_events: [
      "Mexican-American War (1846-1848)",
      "Treaty of Guadalupe Hidalgo (US territorial expansion)",
      "Oregon Treaty establishing 49th parallel border",
      "Establishment of the Smithsonian Institution"
    ]
  },
  {
    number: 12,
    president_name: "Zachary Taylor",
    presidency_start_time: "1849-03-04",
    presidency_end_time: "1850-07-09",
    total_terms: 1,
    unexpected_event: "Died in office (stomach illness, 1850)",
    historical_events: [
      "California Gold Rush",
      "Clayton-Bulwer Treaty",
      "Debates leading up to the Compromise of 1850"
    ]
  },
  {
    number: 13,
    president_name: "Millard Fillmore",
    presidency_start_time: "1850-07-09",
    presidency_end_time: "1853-03-04",
    total_terms: 1,
    unexpected_event: "Succeeded upon death of Zachary Taylor",
    historical_events: [
      "Compromise of 1850 passed",
      "Fugitive Slave Act enforcement",
      "Commodore Perry expedition dispatched to Japan"
    ]
  },
  {
    number: 14,
    president_name: "Franklin Pierce",
    presidency_start_time: "1853-03-04",
    presidency_end_time: "1857-03-04",
    total_terms: 1,
    unexpected_event: null,
    historical_events: [
      "Kansas-Nebraska Act of 1854",
      "Bleeding Kansas border conflicts",
      "Gadsden Purchase (1853)",
      "Treaty of Kanagawa opening Japan"
    ]
  },
  {
    number: 15,
    president_name: "James Buchanan",
    presidency_start_time: "1857-03-04",
    presidency_end_time: "1861-03-04",
    total_terms: 1,
    unexpected_event: null,
    historical_events: [
      "Dred Scott v. Sandford Supreme Court decision",
      "Panic of 1857",
      "John Brown's raid on Harpers Ferry",
      "Secession of Southern states begins (1860-1861)"
    ]
  },
  {
    number: 16,
    president_name: "Abraham Lincoln",
    presidency_start_time: "1861-03-04",
    presidency_end_time: "1865-04-15",
    total_terms: 2,
    unexpected_event: "Assassinated in office by John Wilkes Booth (1865)",
    historical_events: [
      "American Civil War (1861-1865)",
      "Emancipation Proclamation (1863)",
      "Gettysburg Address",
      "Passage of the 13th Amendment abolishing slavery"
    ]
  },
  {
    number: 17,
    president_name: "Andrew Johnson",
    presidency_start_time: "1865-04-15",
    presidency_end_time: "1869-03-04",
    total_terms: 1,
    unexpected_event: "Succeeded upon assassination of Abraham Lincoln",
    historical_events: [
      "Reconstruction Era begins",
      "Alaska Purchase from Russia (1867)",
      "Impeachment trial of Andrew Johnson (first US presidential impeachment)",
      "Passage of the 14th Amendment"
    ]
  },
  {
    number: 18,
    president_name: "Ulysses S. Grant",
    presidency_start_time: "1869-03-04",
    presidency_end_time: "1877-03-04",
    total_terms: 2,
    unexpected_event: null,
    historical_events: [
      "Passage of the 15th Amendment & Enforcement Acts",
      "Establishment of Yellowstone (first US National Park)",
      "Completion of First Transcontinental Railroad",
      "Panic of 1873"
    ]
  },
  {
    number: 19,
    president_name: "Rutherford B. Hayes",
    presidency_start_time: "1877-03-04",
    presidency_end_time: "1881-03-04",
    total_terms: 1,
    unexpected_event: null,
    historical_events: [
      "Compromise of 1877 (end of Reconstruction)",
      "Great Railroad Strike of 1877",
      "Civil service reform initiatives"
    ]
  },
  {
    number: 20,
    president_name: "James A. Garfield",
    presidency_start_time: "1881-03-04",
    presidency_end_time: "1881-09-19",
    total_terms: 1,
    unexpected_event: "Assassinated in office by Charles Guiteau (1881)",
    historical_events: [
      "Second US president assassinated in office",
      "Sparked push for Pendleton Civil Service Act"
    ]
  },
  {
    number: 21,
    president_name: "Chester A. Arthur",
    presidency_start_time: "1881-09-19",
    presidency_end_time: "1885-03-04",
    total_terms: 1,
    unexpected_event: "Succeeded upon assassination of James A. Garfield",
    historical_events: [
      "Pendleton Civil Service Act of 1883",
      "Chinese Exclusion Act of 1882",
      "Modernization of the US Navy (Steel Navy)"
    ]
  },
  {
    number: 22,
    president_name: "Grover Cleveland",
    presidency_start_time: "1885-03-04",
    presidency_end_time: "1889-03-04",
    total_terms: 2,
    unexpected_event: "Served non-consecutive terms (22nd and 24th president)",
    historical_events: [
      "Interstate Commerce Act of 1887",
      "Dawes Act",
      "Dedication of the Statue of Liberty (1886)"
    ]
  },
  {
    number: 23,
    president_name: "Benjamin Harrison",
    presidency_start_time: "1889-03-04",
    presidency_end_time: "1893-03-04",
    total_terms: 1,
    unexpected_event: null,
    historical_events: [
      "Sherman Antitrust Act of 1890",
      "McKinley Tariff",
      "Admission of six new states to the Union",
      "Wounded Knee Massacre"
    ]
  },
  {
    number: 24,
    president_name: "Grover Cleveland",
    presidency_start_time: "1893-03-04",
    presidency_end_time: "1897-03-04",
    total_terms: 2,
    unexpected_event: "Second non-consecutive term",
    historical_events: [
      "Panic of 1893 economic crisis",
      "Pullman Strike intervention (1894)",
      "Repeal of the Sherman Silver Purchase Act"
    ]
  },
  {
    number: 25,
    president_name: "William McKinley",
    presidency_start_time: "1897-03-04",
    presidency_end_time: "1901-09-14",
    total_terms: 2,
    unexpected_event: "Assassinated in office by Leon Czolgosz (1901)",
    historical_events: [
      "Spanish-American War (1898)",
      "Annexation of Hawaii, Puerto Rico, Guam, and the Philippines",
      "Gold Standard Act of 1900",
      "Open Door Policy in China"
    ]
  },
  {
    number: 26,
    president_name: "Theodore Roosevelt",
    presidency_start_time: "1901-09-14",
    presidency_end_time: "1909-03-04",
    total_terms: 2,
    unexpected_event: "Succeeded upon assassination of McKinley, then won re-election",
    historical_events: [
      "Square Deal & trust-busting policies",
      "Construction of the Panama Canal begun",
      "Pure Food and Drug Act & Meat Inspection Act (1906)",
      "Nobel Peace Prize for negotiating Treaty of Portsmouth (Russo-Japanese War)"
    ]
  },
  {
    number: 27,
    president_name: "William Howard Taft",
    presidency_start_time: "1909-03-04",
    presidency_end_time: "1913-03-04",
    total_terms: 1,
    unexpected_event: "Later became 10th Chief Justice of the Supreme Court",
    historical_events: [
      "Dollar Diplomacy",
      "16th Amendment (Federal Income Tax) & 17th Amendment proposed",
      "Broke up Standard Oil and American Tobacco trusts"
    ]
  },
  {
    number: 28,
    president_name: "Woodrow Wilson",
    presidency_start_time: "1913-03-04",
    presidency_end_time: "1921-03-04",
    total_terms: 2,
    unexpected_event: "Suffered debilitating stroke in office (1919)",
    historical_events: [
      "World War I (US entry in 1917)",
      "Fourteen Points & League of Nations proposal",
      "Federal Reserve Act of 1913",
      "19th Amendment (Women's Right to Vote)"
    ]
  },
  {
    number: 29,
    president_name: "Warren G. Harding",
    presidency_start_time: "1921-03-04",
    presidency_end_time: "1923-08-02",
    total_terms: 1,
    unexpected_event: "Died in office (heart attack, 1923)",
    historical_events: [
      "Return to Normalcy campaign",
      "Teapot Dome Scandal",
      "Washington Naval Conference"
    ]
  },
  {
    number: 30,
    president_name: "Calvin Coolidge",
    presidency_start_time: "1923-08-02",
    presidency_end_time: "1929-03-04",
    total_terms: 2,
    unexpected_event: "Succeeded upon death of Harding, then elected in 1924",
    historical_events: [
      "Roaring Twenties economic boom",
      "Indian Citizenship Act of 1924",
      "Kellogg-Briand Pact renouncing war"
    ]
  },
  {
    number: 31,
    president_name: "Herbert Hoover",
    presidency_start_time: "1929-03-04",
    presidency_end_time: "1933-03-04",
    total_terms: 1,
    unexpected_event: null,
    historical_events: [
      "Wall Street Crash of 1929 & onset of Great Depression",
      "Smoot-Hawley Tariff Act",
      "Bonus Army march on Washington",
      "Construction of Hoover Dam began"
    ]
  },
  {
    number: 32,
    president_name: "Franklin D. Roosevelt",
    presidency_start_time: "1933-03-04",
    presidency_end_time: "1945-04-12",
    total_terms: 4,
    unexpected_event: "Died in office (cerebral hemorrhage, 1945; served 4 terms)",
    historical_events: [
      "The New Deal & Social Security Act",
      "World War II (Pearl Harbor attack, Normandy Invasion)",
      "Yalta Conference & UN Founding blueprint",
      "Manhattan Project initiation"
    ]
  },
  {
    number: 33,
    president_name: "Harry S. Truman",
    presidency_start_time: "1945-04-12",
    presidency_end_time: "1953-01-20",
    total_terms: 2,
    unexpected_event: "Succeeded upon death of FDR, then won 1948 election",
    historical_events: [
      "Atomic bomb drops on Hiroshima and Nagasaki (end of WWII)",
      "Marshall Plan & Truman Doctrine",
      "Korean War (1950-1953)",
      "Desegregation of US Armed Forces"
    ]
  },
  {
    number: 34,
    president_name: "Dwight D. Eisenhower",
    presidency_start_time: "1953-01-20",
    presidency_end_time: "1961-01-20",
    total_terms: 2,
    unexpected_event: null,
    historical_events: [
      "End of Korean War armistice",
      "Interstate Highway System creation (1956)",
      "Creation of NASA & space race beginnings",
      "Brown v. Board of Education enforcement (Little Rock Nine)"
    ]
  },
  {
    number: 35,
    president_name: "John F. Kennedy",
    presidency_start_time: "1961-01-20",
    presidency_end_time: "1963-11-22",
    total_terms: 1,
    unexpected_event: "Assassinated in Dallas, Texas by Lee Harvey Oswald (1963)",
    historical_events: [
      "Cuban Missile Crisis (1962)",
      "Apollo Moon landing challenge",
      "Bay of Pigs invasion & Berlin Crisis",
      "Establishment of the Peace Corps"
    ]
  },
  {
    number: 36,
    president_name: "Lyndon B. Johnson",
    presidency_start_time: "1963-11-22",
    presidency_end_time: "1969-01-20",
    total_terms: 2,
    unexpected_event: "Succeeded upon assassination of JFK, won 1964 election, chose not to run in 1968",
    historical_events: [
      "Civil Rights Act of 1964 & Voting Rights Act of 1965",
      "Great Society programs (Medicare & Medicaid)",
      "Major escalation of the Vietnam War",
      "Gulf of Tonkin Resolution"
    ]
  },
  {
    number: 37,
    president_name: "Richard Nixon",
    presidency_start_time: "1969-01-20",
    presidency_end_time: "1974-08-09",
    total_terms: 2,
    unexpected_event: "Resigned from office due to Watergate Scandal (1974)",
    historical_events: [
      "Apollo 11 Moon Landing (1969)",
      "Diplomatic opening of China & détente with USSR (SALT I)",
      "End of US combat role in Vietnam War",
      "Creation of the Environmental Protection Agency (EPA)"
    ]
  },
  {
    number: 38,
    president_name: "Gerald Ford",
    presidency_start_time: "1974-08-09",
    presidency_end_time: "1977-01-20",
    total_terms: 1,
    unexpected_event: "Only president never elected as president or vice-president",
    historical_events: [
      "Presidential pardon of Richard Nixon",
      "Fall of Saigon & end of Vietnam War (1975)",
      "Helsinki Accords"
    ]
  },
  {
    number: 39,
    president_name: "Jimmy Carter",
    presidency_start_time: "1977-01-20",
    presidency_end_time: "1981-01-20",
    total_terms: 1,
    unexpected_event: null,
    historical_events: [
      "Camp David Accords between Israel and Egypt",
      "Iran Hostage Crisis (1979-1981)",
      "Creation of Department of Energy & Department of Education",
      "Soviet invasion of Afghanistan & 1980 Moscow Olympics boycott"
    ]
  },
  {
    number: 40,
    president_name: "Ronald Reagan",
    presidency_start_time: "1981-01-20",
    presidency_end_time: "1989-01-20",
    total_terms: 2,
    unexpected_event: "Survived assassination attempt (1981)",
    historical_events: [
      "Reaganomics (supply-side tax cuts & deregulation)",
      "Cold War climax & INF Treaty with Gorbachev",
      "Iran-Contra affair",
      "Strategic Defense Initiative (Star Wars)"
    ]
  },
  {
    number: 41,
    president_name: "George H. W. Bush",
    presidency_start_time: "1989-01-20",
    presidency_end_time: "1993-01-20",
    total_terms: 1,
    unexpected_event: null,
    historical_events: [
      "Fall of Berlin Wall & dissolution of Soviet Union",
      "Gulf War (Operation Desert Storm, 1991)",
      "Americans with Disabilities Act (ADA) of 1990",
      "Negotiation of NAFTA"
    ]
  },
  {
    number: 42,
    president_name: "Bill Clinton",
    presidency_start_time: "1993-01-20",
    presidency_end_time: "2001-01-20",
    total_terms: 2,
    unexpected_event: "Impeached by House in 1998, acquitted by Senate",
    historical_events: [
      "1990s economic boom & federal budget surplus",
      "Passage and enactment of NAFTA",
      "Dayton Accords ending Bosnian War",
      "Dot-com internet revolution"
    ]
  },
  {
    number: 43,
    president_name: "George W. Bush",
    presidency_start_time: "2001-01-20",
    presidency_end_time: "2009-01-20",
    total_terms: 2,
    unexpected_event: null,
    historical_events: [
      "September 11 terrorist attacks (2001)",
      "War on Terror (Wars in Afghanistan & Iraq)",
      "Department of Homeland Security created",
      "2008 Financial Crisis & TARP"
    ]
  },
  {
    number: 44,
    president_name: "Barack Obama",
    presidency_start_time: "2009-01-20",
    presidency_end_time: "2017-01-20",
    total_terms: 2,
    unexpected_event: "First African American US President",
    historical_events: [
      "Affordable Care Act (Obamacare, 2010)",
      "Economic recovery from Great Recession (ARRA)",
      "Operation Neptune Spear (killing of Osama bin Laden)",
      "Paris Climate Accord & Iran Nuclear Deal (JCPOA)"
    ]
  },
  {
    number: 45,
    president_name: "Donald Trump",
    presidency_start_time: "2017-01-20",
    presidency_end_time: "2021-01-20",
    total_terms: 2,
    unexpected_event: "Served non-consecutive terms (45th and 47th president)",
    historical_events: [
      "Tax Cuts and Jobs Act of 2017",
      "USMCA trade agreement replacing NAFTA",
      "Abraham Accords in the Middle East",
      "Operation Warp Speed (COVID-19 vaccine development)"
    ]
  },
  {
    number: 46,
    president_name: "Joe Biden",
    presidency_start_time: "2021-01-20",
    presidency_end_time: "2025-01-20",
    total_terms: 1,
    unexpected_event: null,
    historical_events: [
      "Infrastructure Investment and Jobs Act",
      "Inflation Reduction Act & CHIPS Act",
      "US withdrawal from Afghanistan (2021)",
      "International coalition support for Ukraine"
    ]
  }
];

// Every card receives three concise AP US History study lenses.  The existing
// event data remains the source of truth, while these classifiers keep the
// facts useful for all 46 entries (including short or transitional terms).
function createApFacts(president) {
  const events = president.historical_events || [];
  const legislativePattern = /act|amendment|law|tariff|bank|court|judiciary|civil service|new deal|program|reform|budget|tax|infrastructure|health|immigration/i;
  const foreignPattern = /treaty|war|doctrine|purchase|annexation|foreign|france|britain|mexico|japan|russia|germany|europe|china|korea|vietnam|iraq|afghanistan|nato|trade|international|diplom|accord|alliance/i;
  const legislative = events.filter(event => legislativePattern.test(event)).slice(0, 3);
  const foreign = events.filter(event => foreignPattern.test(event)).slice(0, 3);
  const turning = events.filter(event => !legislative.includes(event) && !foreign.includes(event)).slice(0, 3);
  if (!legislative.length) legislative.push(events[0] || 'Administration of the federal government');
  if (!foreign.length) foreign.push(events[1] || events[0] || 'Diplomatic priorities of the administration');
  if (president.unexpected_event) turning.unshift(president.unexpected_event);
  if (!turning.length) turning.push(events.at(-1) || 'A consequential presidential transition');
  return { legislative: legislative.slice(0, 3), foreign: foreign.slice(0, 3), turning_points: turning.slice(0, 3) };
}

export const PRESIDENTS_DATA = PRESIDENTS_RAW.map(president => ({ ...president, ap_facts: createApFacts(president) }));

// Helper to get initials hint (e.g., George Washington -> G.W.)
export function getInitialsHint(name) {
  if (!name) return "";
  // Split name parts and extract initials
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0][0].toUpperCase() + ".";
  // If 2 parts: First and Last
  // If 3+ parts (e.g. John Quincy Adams -> J.Q.A. or Franklin D. Roosevelt -> F.D.R.)
  return parts.map(p => p[0].toUpperCase() + ".").join(" ");
}

// Canonical aliases lookup for smart validation
export const PRESIDENT_ALIASES = {
  1: ["george washington", "washington"],
  2: ["john adams", "j adams", "adams"],
  3: ["thomas jefferson", "t jefferson", "jefferson"],
  4: ["james madison", "j madison", "madison"],
  5: ["james monroe", "j monroe", "monroe"],
  6: ["john quincy adams", "jq adams", "j q adams", "john q adams", "quincy adams"],
  7: ["andrew jackson", "a jackson", "jackson"],
  8: ["martin van buren", "van buren", "m van buren"],
  9: ["william henry harrison", "wh harrison", "william h harrison", "w h harrison", "william harrison", "harrison"],
  10: ["john tyler", "j tyler", "tyler"],
  11: ["james k polk", "james polk", "polk", "j k polk", "jk polk", "james knox polk"],
  12: ["zachary taylor", "z taylor", "taylor"],
  13: ["millard fillmore", "m fillmore", "fillmore"],
  14: ["franklin pierce", "f pierce", "pierce"],
  15: ["james buchanan", "j buchanan", "buchanan"],
  16: ["abraham lincoln", "lincoln", "a lincoln", "abe lincoln"],
  17: ["andrew johnson", "a johnson", "johnson"],
  18: ["ulysses s grant", "ulysses grant", "grant", "u s grant", "us grant"],
  19: ["rutherford b hayes", "rutherford hayes", "hayes", "r b hayes", "rb hayes"],
  20: ["james a garfield", "james garfield", "garfield", "j a garfield", "ja garfield"],
  21: ["chester a arthur", "chester arthur", "arthur", "c a arthur", "ca arthur"],
  22: ["grover cleveland", "cleveland", "g cleveland"],
  23: ["benjamin harrison", "b harrison", "ben harrison"],
  24: ["grover cleveland", "cleveland", "g cleveland"],
  25: ["william mckinley", "mckinley", "w mckinley"],
  26: ["theodore roosevelt", "teddy roosevelt", "roosevelt", "t roosevelt", "t r"],
  27: ["william howard taft", "william taft", "taft", "w h taft", "wh taft"],
  28: ["woodrow wilson", "wilson", "w wilson"],
  29: ["warren g harding", "warren harding", "harding", "w g harding", "wg harding"],
  30: ["calvin coolidge", "coolidge", "c coolidge"],
  31: ["herbert hoover", "hoover", "h hoover"],
  32: ["franklin d roosevelt", "franklin roosevelt", "fdr", "f d roosevelt", "f d r", "franklin delano roosevelt"],
  33: ["harry s truman", "harry truman", "truman", "h s truman", "hs truman"],
  34: ["dwight d eisenhower", "dwight eisenhower", "eisenhower", "ike", "d d eisenhower"],
  35: ["john f kennedy", "john kennedy", "jfk", "j f kennedy", "j f k", "kennedy"],
  36: ["lyndon b johnson", "lyndon johnson", "lbj", "l b johnson", "l b j"],
  37: ["richard nixon", "nixon", "r nixon", "richard m nixon"],
  38: ["gerald ford", "ford", "g ford", "gerald r ford"],
  39: ["jimmy carter", "carter", "j carter", "james carter"],
  40: ["ronald reagan", "reagan", "r reagan"],
  41: ["george h w bush", "george hw bush", "george bush sr", "bush sr", "george bush 41", "george h bush"],
  42: ["bill clinton", "clinton", "b clinton", "william clinton", "william j clinton"],
  43: ["george w bush", "george bush jr", "bush jr", "george bush 43", "w bush", "gw bush"],
  44: ["barack obama", "obama", "b obama"],
  45: ["donald trump", "trump", "d trump"],
  46: ["joe biden", "biden", "j biden", "joseph biden", "joseph r biden"]
};

if (typeof window !== 'undefined') {
  window.PRESIDENTS_DATA = PRESIDENTS_DATA;
  window.getInitialsHint = getInitialsHint;
  window.PRESIDENT_ALIASES = PRESIDENT_ALIASES;
}
