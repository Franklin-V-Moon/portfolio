// Country ID is ISO Numeric
// Geo dots can be added using https://geojson.io/

import { Advisory } from "./../travel/types";
import { TravelVideoMetaData } from "../travel/types";

export const publicCDNVideoUrl = "https://d3atatnx15erez.cloudfront.net/";
export const insecureRestrictionKey = "helloworld";
export const scorecardColorsPrimary = ["#ffeb3b", "#2781e7", "#cf32eb"];
export const scorecardColorsSecondary = [
	"rgb(255, 232, 59)",
	"rgb(39 129 231)",
	"rgb(206 147 216)",
];

export const worldMapOnlyDots = [
	{
		country: { name: "Australia", id: 36 },
		dots: [
			"144.944493, -37.81601",
			"144.2900967, -38.1424507",
			"142.4364428, -38.3461947",
			"143.770288, -37.6108567",
			"142.1188817, -36.694106",
			"142.0047375, -37.7356629",
			"142.9277086, -37.2764265",
			"141.5896735, -38.3378608",
			"140.7813911, -37.8219941",
			"140.6694331, -38.0502839",
			"141.6794064, -37.5821552",
			"142.123639, -34.1898889",
			"144.2466332, -36.7508715",
			"146.2312275, -37.5695694",
			"145.3275418, -36.3857102",
			"147.1356108, -41.4466649",
			"146.3110622, -41.1563033",
			"147.350337, -42.8853328",
			"138.528291, -34.9177317",
			"151.0624733, -33.9001021",
			"153.0509951, -27.5289448",
			"153.4576146, -28.099221",
			"141.3224186, -31.9170721",
			"115.7215305, -31.9109711",
			"130.8347233, -12.4647081",
			"145.7502936, -16.938281",
			"145.1053912, -15.2867597",
			"146.782318, -19.2705372",
		],
	},
	{
		country: { name: "France", id: 250 },
		dots: ["-0.5902417, 44.8401222"],
	},
	{
		country: { name: "Romania", id: 642 },
		dots: ["26.0449515, 44.467742"],
	},
	{
		country: { name: "Germany", id: 276 },
		dots: ["6.9592735, 50.9379608"],
	},
	{
		country: { name: "Spain", id: 724 },
		dots: [
			"-8.6319224, 42.1855616",
			"-8.4253374, 42.8217154",
		],
	},
	{
		country: { name: "Poland", id: 616 },
		dots: ["19.9445, 50.0647"],
	},
];

export const travelVideoMetaData: TravelVideoMetaData[] = [
	{
		title: "China",
		year: 2017,
		hostedLink: "china",
		link: "china",
		backupLink:
			"https://drive.google.com/drive/folders/1aeSnxyDpaxbATvXgPq0CGKsVMvzYYCIp?usp=sharing",
		restricted: false,
		extras: {
			countries: [{ name: "China", id: 156 }],
			trailer: "chinatrailer",
			scorecard: {
				beauty: [7],
				affordability: [9],
				food: [1],
				hospitality: [2],
				safety: [10],
				accessibility: [6],
				video: [1],
			},
			finalScore: 4,
			challenges: [
				"Many hotels refuse to check foreigners in, often based on skin color",
				"Google and Facebook services are blocked by the government which includes Gmail, Play Store, Maps, Instagram and Youtube",
			],
			dos: [
				"Install a VPN on your phone before arriving to access Google & Facebook services",
			],
			donts: [
				"Visit only major (Tier 1) cities",
				"Attempt a 'hookup', Chinese people generally have strong traditional/conservative values",
			],
			advice: {
				travelLength: "1 - 3 Months",
				currency: "CN¥",
				season: "April - October",
				dailyBudget: "¥300 ($40 USD)",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/china",
				advice: Advisory.Level2,
			},
			music: [
				{
					title: "Lay It On Me - Vance Joy",
					link: "https://music.youtube.com/watch?v=pbMWNMB2u7Y&si=ZMJv0TGBG9bXV3Oz",
				},
				{
					title: "La Da Dee - Cody Simpson",
					link: "https://music.youtube.com/watch?v=Qo9YPK4-IEQ&si=lSap8-n8r3vzOAcO",
				},
				{
					title: "I'm Born To Run - American Authors",
					link: "https://music.youtube.com/watch?v=TTvWhWZPrZs&si=o5ayxDdnHZs73ikA",
				},
				{
					title: "Chinatown - Liam Gallagher",
					link: "https://music.youtube.com/watch?v=1yh8sp12U58&si=n1nISGoMYRatztdb",
				},
				{
					title: "Pandora - James Horner AVATAR",
					link: "https://music.youtube.com/watch?v=qGV7o3wiadg&si=QmF5VQxVok9P1_oP",
				},
				{
					title: "Me and Juliet Down By The Schoolyard - Paul Simon",
					link: "https://music.youtube.com/watch?v=1cs6U097kNQ&si=ZMXN6ZM4X83LWb4H",
				},
			],
			extraLinks: [
				{
					title: "38 countries can now visit China visa-free",
					link: "https://www.euronews.com/travel/2024/11/22/china-aims-to-boost-tourism-by-giving-visa-free-entry-to-these-five-european-countries",
				},
			],
			extraVideos: [
				{
					title: "New Colombo Plan Official Presentation",
					hostedLink: "chinancp",
				},
				{
					title: "Bloopers and Funny Moments",
					hostedLink: "chinabloopers",
				},
			],
		},
	},
	{
		title: "Nepal",
		year: 2018,
		hostedLink: "nepal",
		link: "nepal",
		backupLink:
			"https://drive.google.com/drive/folders/1o683sYupSphrD9cv-SHIXUILJ_NJNy1W?usp=sharing",
		restricted: false,
		extras: {
			countries: [{ name: "Nepal", id: 524 }],
			dots: [
				"85.2974667, 27.706707",
				"85.5449331, 27.6068202",
				"83.993879, 28.2090936",
				"83.9898782, 29.1875367",
				"84.4030685, 27.6767235",
			],
			trailer: "nepaltrailer",
			scorecard: {
				beauty: [10],
				affordability: [9],
				food: [3],
				hospitality: [7],
				safety: [7],
				accessibility: [7],
				video: [1],
			},
			finalScore: 5,
			challenges: [
				"Getting around is difficult, except flying. Don't drive cross country unless you're mentally prepared for it.",
			],
			donts: [
				"I strongly suggest you don't do Everest Basecamp. It's not beautiful or fun compared to other more beautiful and rewarding mountains like Annapurna.",
			],
			dos: [
				"Pack plenty of food poisoning medication.",
				"Try out some of the refreshments in Pokhara and hangout on the lake.",
			],
			advice: {
				travelLength: "1 month",
				currency: "Nepalese Rupee NPR",
				season: "September - May",
				dailyBudget: "$20usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/nepal",
				advice: Advisory.Level2,
			},
			music: [
				{
					title: "Zero - Imagine Dragons",
					link: "https://music.youtube.com/watch?v=Du1-glzUBZk&si=QC6z3X38dJzCk8fI",
				},
				{
					title: "Paradise - Ofenbach",
					link: "https://music.youtube.com/watch?v=Rz-pEgjwxwc&si=CXhaMvs5boBXvexZ",
				},
				{
					title: "Lemon To A Knife Fight - The Wombats",
					link: "https://music.youtube.com/watch?v=PSP-K2d-qRU&si=ue4j0sR4AtgPUNDn",
				},
				{
					title: "False Confidence - Noah Kahan",
					link: "https://music.youtube.com/watch?v=ePSEafF0K5k&si=AtP7rvYps5i1HHaV",
				},
			],
		},
	},
	{
		title: "Indonesia",
		year: 2019,
		hostedLink: "indonesia",
		link: "indonesia",
		backupLink:
			"https://drive.google.com/drive/folders/1xwYqAdgA8zi0T_mJ2ulkJ9iHIRlxRz8n?usp=sharing",
		restricted: true,
		extras: {
			countries: [{ name: "Indonesia", id: 360 }],
			dots: [
				"115.1843145, -8.6842507",
				"116.2667628, -8.8906651",
				"106.5178454, -6.0992963",
				"117.1298981, -0.5084507",
				"115.6806849, -0.229041",
			],
			trailer: "baliindonesiatrailer",
			scorecard: {
				beauty: [7],
				affordability: [8],
				food: [5],
				hospitality: [5],
				safety: [6],
				accessibility: [9],
				video: [4],
			},
			finalScore: 5,
			challenges: [
				"Taxis are really scammy and scummy. Don't trust them, secure a price in advance and avoid at all costs..",
			],
			donts: [
				"Carry any illicit substances around, they're hyper illegal and tourists are often made examples of.",
			],
			dos: [
				"Carry a sarong wherever you go, many temples require your knees/shoulders to be covered but if you have your own you won't have to rent one.",
			],
			advice: {
				travelLength: "Indonesia 1 - 2 months / Bali 1 weeks",
				currency: "Indonesian Rupiah IDR",
				season: "April - October",
				dailyBudget: "$50usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/indonesia",
				advice: Advisory.Level2,
			},
			highlights: [
				{
					title: "White Water Rafting",
					timecode: 71,
				},
			],
			music: [
				{
					title: "Boom Boom Boom - The Outhere Brothers",
					link: "https://music.youtube.com/watch?v=TnT0-zACewU&si=vMZ76leFunzIn_OX",
				},
				{
					title: "Rainy Zurich - The Fray",
					link: "https://music.youtube.com/watch?v=yp1OfqMGktk&si=9L3Z9FM4UWS4OWV2",
				},
			],
			tags: ["Keegan Guidotti"],
		},
	},
	{
		title: "Malaysia & Singapore",
		year: 2019,
		hostedLink: "malaysiasingapore",
		link: "malaysia-singapore",
		backupLink:
			"https://drive.google.com/drive/folders/1PZPEkze3XtwuziX6-Caz3x5M3C8uxKsU?usp=sharing",
		restricted: false,
		extras: {
			countries: [
				{ name: "Malaysia", id: 458 },
				{ name: "Singapore", id: 702 },
			],
			dots: ["101.6717806, 3.1388845", "103.8131686, 1.3249289"],
			trailer: "malaysiasingaporetrailer",
			scorecard: {
				beauty: [3, 6],
				affordability: [7, 4],
				food: [3, 6],
				hospitality: [5, 5],
				safety: [7, 10],
				accessibility: [7, 10],
				video: [3, 3],
			},
			finalScore: 4,
			challenges: [
				"Malaysia is fairly boring over all, nothing really happens so it's good to travel fast and bring some buddies.",
			],
			donts: ["Chewing gum publically is illegal in Singapore."],
			advice: {
				travelLength: "Malaysia: 1 week / Singapore: 1 week",
				currency: "Malaysia Ringit MYR / Singapore dollar SGD",
				season: "February - April",
				dailyBudget: "Malaysia: $30usd / Singapore $60-100usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/Asia",
				advice: Advisory.Level1,
			},
			music: [
				{
					title: "Thrills - Space Primates",
					link: "https://music.youtube.com/watch?v=UuSepF0OT9E&si=gc-Yq-yP-vYJ-mjw",
				},
				{
					title: "Sleeping At Night - Caught a Ghost",
					link: "https://music.youtube.com/watch?v=uH7jG5aI82g&si=Rk59Itgv3KN8Gw4U",
				},
				{
					title: "Sleepless Nights - Ayokay",
					link: "https://music.youtube.com/watch?v=uH7jG5aI82g&si=Cnc7tF2cWqscK9-1",
				},
				{
					title: "Open My Mouth - Kiiara",
					link: "https://music.youtube.com/watch?v=GrioYGaPRUM&si=qzP9xc_2eDUzuJjN",
				},
				{
					title: "High - Sir Sly",
					link: "https://music.youtube.com/watch?v=Zrck6SV6T4M&si=mmf7j7jw7Ei4tk_o",
				},
				{
					title: "Vodka Nation - DJ Blyatman",
					link: "https://music.youtube.com/watch?v=rI_SOnt4KwY&si=ynSECMNdzLVZy9bo",
				},
			],
			extraVideos: [
				{
					title: "Aengus Bowers - Registered Shape Cutter",
					hostedLink: "registeredShapeCutter",
				},
			],
			tags: ["Keegan Guidotti"],
		},
	},
	{
		title: "New Zealand",
		year: 2019,
		hostedLink: "newzealand",
		link: "new-zealand",
		backupLink:
			"https://drive.google.com/drive/folders/1q-5yyEWifu1rdyHtk5leUm_JDaIoEpFO?usp=sharing",
		restricted: false,
		extras: {
			subtitles: ["English"],
			countries: [{ name: "New Zealand", id: 554 }],
			dots: [
				"172.590347, -43.5101155",
				"168.623175, -45.0251339",
				"169.1147006, -44.6932349",
				"171.1953523, -42.4505121",
				"171.1808004, -44.3877231",
			],
			trailer: "newzealandtrailer",
			scorecard: {
				beauty: [8],
				affordability: [2],
				food: [7],
				hospitality: [2],
				safety: [9],
				accessibility: [4],
				video: [6],
			},
			finalScore: 4,
			challenges: [
				"Renting a car when you're under 25 is a headache. Double check you can hire it ahead of time.",
			],
			dos: [
				"Checkout the Antarctic centre and try a ride in the Haagland.",
				"Rent a vehicle, public transport is a huge hassle",
			],
			donts: [
				"Skip the chance to go Skiing, it's a beautiful country and shredding powder in the southern hemisphere is wonderful.",
			],
			advice: {
				travelLength: "2 weeks",
				currency: "New Zealand Dollar NZD",
				season: "October - February",
				dailyBudget: "$200usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/pacific/new-zealand",
				advice: Advisory.Level1,
			},
			highlights: [
				{
					title: "Driving a Haagland",
					timecode: 711,
				},
			],
			music: [
				{
					title: "If You Wanna - The Vaccines",
					link: "https://music.youtube.com/watch?v=hOkeNOlKfo8&si=8WvhRoNBcdJ819OF",
				},
				{
					title: "The Bridge of Khazad Dum - Howard Shore",
					link: "https://music.youtube.com/watch?v=vbKy6FuACKg&si=D8RUMbOJCBamZ14y",
				},
				{
					title: "Where No One Goes - John Powell",
					link: "https://music.youtube.com/watch?v=BM8gC3Oj0OA&si=Fzx_xXlYuwC0_6z9",
				},
				{
					title: "Time In A Bottle - YUNGBLUD",
					link: "https://music.youtube.com/watch?v=7pRh9JqmMU0&si=GUVh8QRMbJjfdMmH",
				},
			],
		},
	},
	{
		title: "Japan",
		year: 2020,
		hostedLink: "japan",
		link: "japan",
		backupLink:
			"https://drive.google.com/drive/folders/16ekQGT90_76BCrX_mbiN3JDhnKrMG1-2?usp=sharing",
		restricted: false,
		extras: {
			subtitles: ["English", "Ukrainian"],
			countries: [{ name: "Japan", id: 392 }],
			dots: [
				"139.7811052, 35.6917462",
				"140.0792764, 35.6108804",
				"136.8103733, 35.1754331",
				"135.4067445, 34.7197836",
				"132.4218077, 34.3974154",
				"132.9798679, 34.3082347",
			],
			trailer: "japantrailer",
			scorecard: {
				beauty: [8],
				affordability: [4],
				food: [7],
				hospitality: [4],
				safety: [10],
				accessibility: [10],
				video: [8],
			},
			finalScore: 9,
			dos: [
				"Make your own custom cup of noodles in Osaka.",
				"Hit up a PokeStore if you're into Pokemon.",
				"Take advantage of the Japan Rail Pass, allowing you access to unlimited high speed trains for as long as you need.",
			],
			donts: [
				"Just do the classic Osaka > Kyoto > Tokyo route. It's extremely touristy and you'll miss much of what makes Japan feel special.",
			],
			advice: {
				travelLength: "1 month",
				currency: "Japanese Yen JPY",
				season: "March - September",
				dailyBudget: "$150usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/japan",
				advice: Advisory.Level1,
			},
			highlights: [
				{
					title: "On The News",
					timecode: 900,
				},
				{
					title: "Flying Home In COVID",
					timecode: 1734,
				},
			],
			music: [
				{
					title: "Tokyo - Owl City",
					link: "https://music.youtube.com/watch?v=46y8D7b0Fow&si=B0hoNdcAJny-Q5pO",
				},
				{
					title: "Lost In Japan - Shawn Mendes & Zedd",
					link: "https://music.youtube.com/watch?v=3744JiYOeFw&si=MhkJe4o5T-qdnVlG",
				},
				{
					title: "Mr. Blue Sky - Electric Light Orchestra",
					link: "https://music.youtube.com/watch?v=wuJIqmha2Hk&si=k0jGJJ06HDGWZju5",
				},
				{
					title: "PONPONPON - Kyary Pamyu",
					link: "https://music.youtube.com/watch?v=T_Rn8TAIL2w&si=PWuqi2saCs6XUjyb",
				},
				{
					title: "Level Of Concern - Twenty One Pilots",
					link: "https://music.youtube.com/watch?v=lXYZSDled4c&si=Z_W5oB7r18boek_M",
				},
				{
					title: "Tokyo Drift - Teriyaki Boyz",
					link: "https://music.youtube.com/watch?v=_SVxbdQR6Eg&si=TSsRBFisN2NW8dEQ",
				},
				{
					title: "Re:Re: - Asian Kung-Fu Generation",
					link: "https://music.youtube.com/watch?v=_v_Voe5KD1M&si=MMDUOT0chnogCoVe",
				},
				{
					title: "Nintendo Mii Theme",
					link: "https://music.youtube.com/watch?v=SZBV-rEltpk&si=7x-h5LiUur5os2aw",
				},
			],
			extraLinks: [
				{
					title: "Japan Rail Pass",
					link: "https://japanrailpass.net/en/",
				},
			],
			tags: ["Keegan Guidotti"],
		},
	},
	{
		title: "Thailand",
		year: 2022,
		hostedLink: "thailand",
		link: "thailand",
		backupLink:
			"https://drive.google.com/drive/folders/1MMl5yLAUNf9t-nBdIVktxjwQbfo385ZV?usp=sharing",
		restricted: false,
		extras: {
			subtitles: ["English"],
			countries: [{ name: "Thailand", id: 764 }],
			trailer: "thailandtrailer",
			scorecard: {
				beauty: [7],
				affordability: [8],
				food: [5],
				hospitality: [7],
				safety: [8],
				accessibility: [8],
				video: [5],
			},
			finalScore: 8,
			challenges: [
				"Police corruption is rampant and sometimes unavoidable. Always be ready to pay a bribe or get done for something you didn't do.",
			],
			dos: [
				"Don't miss some of the offbeat 'ancient' places like Ayutthaya, Nan and Sukhothai.",
				"Take a grab/bolt bike places, you order them like any Uber but ride on the back. They're actually quite skilled so don't stress too much about danger.",
				"Got any broken tech? Take it to MBK in Bangkok for a very cheap once-over and enjoy the experience.",
			],
			donts: [
				"Avoid the Full Moon Party, it's really not any different to an average walking street except the drinks are super strong and it's a logistical nightmare to get in/out.",
				"Just stick to Phuket island, ensure you leave the island and explore the surrounds like Phi Phi and Krabi - Phuket itself is very underwhelming.",
			],
			advice: {
				travelLength: "1 - 2 months",
				currency: "Thai Baht THB",
				season: "November - April",
				dailyBudget: "$30usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/thailand",
				advice: Advisory.Level2,
			},
			music: [
				{
					title: "As It Was - Harry Styles",
					link: "https://music.youtube.com/watch?v=wa5gkHMqbls&si=KriK0ouY6Qm_r3NI",
				},
				{
					title: "What You Do To Me - Blanks",
					link: "https://music.youtube.com/watch?v=kb9fbX2Ahpc&si=fyHA-81HGhEOsPbi",
				},
				{
					title: "Live A Little - Chaz Cardigan",
					link: "https://music.youtube.com/watch?v=kb9fbX2Ahpc&si=axlYM6lCJLlmjJSU",
				},
			],
			tags: ["Phillip Sgardelis", "Keegan Guidotti"],
		},
	},
	{
		title: "South Korea",
		year: 2022,
		hostedLink: "southkorea",
		link: "south-korea",
		backupLink:
			"https://drive.google.com/drive/folders/1-qXArc3DWxqAKXxQfIAWwwtha53Qcn0O?usp=sharing",
		restricted: true,
		extras: {
			subtitles: ["English"],
			countries: [{ name: "South Korea", id: 410 }],
			dots: [
				"126.4619335, 37.4759555",
				"126.9768158, 37.5726181",
				"126.680176, 37.9492921",
				"127.6934825, 37.8835632",
				"129.0224918, 35.1826142",
			],
			trailer: "southkoreatrailer",
			scorecard: {
				beauty: [5],
				affordability: [6],
				food: [4],
				hospitality: [3],
				safety: [9],
				accessibility: [7],
				video: [7],
			},
			finalScore: 7,
			challenges: [
				"Hostels can be a bit hit or miss, make sure to remain flexible if the scene isn't for you.",
				"The night life in Seoul is amazing but getting home late can be a real slog, make sure to plan ahead.",
			],
			dos: [
				"Checkout Yongma land, a completely abandoned theme park built before the 2008 recession which feels like a real horror movie.",
				"Don't miss the DMZ, it's so accessible from Seoul and fascinating.",
			],
			advice: {
				travelLength: "2 weeks",
				currency: "Korean Won KRW",
				season: "April - June & September - October",
				dailyBudget: "$100usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/south-korea-republic-korea",
				advice: Advisory.Level1,
			},
			highlights: [
				{
					title: "Abandoned Theme Park",
					timecode: 333,
				},
				{
					title: "Demilitarized Zone",
					timecode: 434,
				},
			],
			music: [
				{
					title: "LIKEY - Twice",
					link: "https://music.youtube.com/watch?v=5gZl0PYC2Ho&si=8M9l7X8k08WBUvO6",
				},
				{
					title: "Dolphin - Oh My Girl",
					link: "https://music.youtube.com/watch?v=bac9H_DxQ6g&si=TP6uhr51HxsajVrs",
				},
				{
					title: "Dynamite - BTS",
					link: "https://music.youtube.com/watch?v=DHycmwZxQ0w&si=oe1_CRnsHc3oWxLZ",
				},
				{
					title: "Dirty Little Animals - Bones UK",
					link: "https://music.youtube.com/watch?v=jRU9L45V1Qo&si=YJ-Ye1GX2BCWGiak",
				},
			],
			tags: ["Phillip Sgardelis"],
		},
	},
	{
		title: "United Arab Emirates",
		year: 2022,
		hostedLink: "uae",
		link: "uae",
		backupLink:
			"https://drive.google.com/drive/folders/1u6-BtdvLQ8E-azD-iOX8b7aM1ngCuiMH?usp=sharing",
		restricted: true,
		extras: {
			subtitles: ["English"],
			countries: [{ name: "United Arab Emirates", id: 784 }],
			dots: [
				"54.3755381, 24.4524242",
				"55.3051545, 25.2715694",
				"55.3717746, 24.2390938",
			],
			trailer: "uaetrailer",
			scorecard: {
				beauty: [4],
				affordability: [2],
				food: [2],
				hospitality: [3],
				safety: [9],
				accessibility: [5],
				video: [4],
			},
			finalScore: 4,
			challenges: [
				"Getting around can be a challenge as the cities are completely built around cars. There is a metro but it's cramped and expensive.",
			],
			dos: [
				"If visiting Dubai, Book tickets for the 'museum of the future' in advance, well worth it.",
				"Try out indoor skiing, it's surprisingly fun and good value compared to regular skiing.",
			],
			advice: {
				travelLength: "1 week",
				currency: "UAE Dirham AED",
				season: "November - April",
				dailyBudget: "$200usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/middle-east/united-arab-emirates",
				advice: Advisory.Level2,
			},
			highlights: [
				{
					title: "DevSlam",
					timecode: 63,
				},
				{
					title: "Sand Surfing",
					timecode: 270,
				},
				{
					title: "Skiing",
					timecode: 312,
				},
			],
			music: [
				{
					title: "I Really Want to Stay At Your House - Cyberpunk 2077",
					link: "https://music.youtube.com/watch?v=Rbgw_rduQpM&si=xxR5jsqkmccjxhpA",
				},
				{
					title: "I Ain't Worried - OneRepublic",
					link: "https://music.youtube.com/watch?v=NF7oYY7Lhq4&si=3mJgkypiK4RLD23d",
				},
				{
					title: "Sunshine - OneRepublic",
					link: "https://music.youtube.com/watch?v=THZfYYSReDs&si=8Du2gNMahs-f5VTo",
				},
			],
		},
	},
	{
		title: "Fiji",
		year: 2022,
		hostedLink: "fiji",
		link: "fiji",
		backupLink:
			"https://drive.google.com/drive/folders/1lDzBYAhye2L7cbIM8hsbkKXxNSsyeDEH?usp=sharing",
		restricted: true,
		extras: {
			subtitles: ["English"],
			countries: [{ name: "Fiji", id: 242 }],
			dots: ["178.4501, -18.1248"],
			trailer: "fijitrailer",
			scorecard: {
				beauty: [3],
				affordability: [4],
				food: [2],
				hospitality: [4],
				safety: [8],
				accessibility: [6],
				video: [3],
			},
			finalScore: 3,
			challenges: [
				"It's quite difficult getting around without a guide or tour especially the main island, which is why most people buy a package holiday.",
			],
			dos: [
				"Day trips to various resorts, they often cover your transport fees in the hopes you buy food/alcohol.",
				"Wear strong sunscreen and apply often, it's incredibly easy to get burnt in Fiji",
			],
			donts: ["Visit during rainy season."],
			advice: {
				travelLength: "1 week",
				currency: "Fijian dollar FJD",
				season: "June - September",
				dailyBudget: "$150usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/pacific/fiji",
				advice: Advisory.Level1,
			},

			music: [
				{
					title: "Mona Lisa - Mxmtoon",
					link: "https://music.youtube.com/watch?v=sGgKlhi1_6M&si=olJ4Hp7yiLNQGKrK",
				},
				{
					title: "My Mind",
					link: "https://music.youtube.com/watch?v=SfYCVetiL30&si=w9zfpQakvakeaBFl",
				},
			],
			tags: ["Keegan Guidotti"],
		},
	},
	{
		title: "Cambodia, Laos and Vietnam",
		year: 2023,
		hostedLink: "cambodialaosvietnam",
		link: "cambodia-laos-vietnam",
		backupLink:
			"https://drive.google.com/drive/folders/1hSYkYe8KtrLiVZ2CoGtXjDogpRE4gakY?usp=sharing",
		restricted: true,
		reelLinks: ["https://www.instagram.com/reel/Cy-7c3yLFuE/"],
		instagramLinks: [
			"https://www.instagram.com/p/CpfKGORr12k/?img_index=1",
			"https://www.instagram.com/p/Cph3kEdLXFh/?img_index=1",
			"https://www.instagram.com/p/CpolhlDLS87/?img_index=1",
			"https://www.instagram.com/p/CpvKryKr-qx/?img_index=1",
			"https://www.instagram.com/p/Cpxt4mHJiwQ/?img_index=1",
			"https://www.instagram.com/p/Cp23tBbPq61/?img_index=1",
			"https://www.instagram.com/p/CqD9tCMBNH4/?img_index=1",
			"https://www.instagram.com/p/CqJB8WLhyXZ/?img_index=1",
			"https://www.instagram.com/p/DJhWKcdh_ex/?hl=en&img_index=1",
		],
		extras: {
			subtitles: ["English"],
			countries: [
				{ name: "Cambodia", id: 116 },
				{ name: "Laos", id: 418 },
				{ name: "Vietnam", id: 704 },
			],
			dots: [
				"104.870516, 11.5779624",
				"103.8077439, 13.3772451",
				"104.1763616, 10.613304",
				"105.8044969, 15.1121616",
				"102.5694339, 18.0115747",
				"102.1228082, 19.8889746",
				"102.4474957, 18.9196218",
				"105.8614139, 21.0269023",
				"104.9810237, 22.828049",
				"103.7651249, 22.3521879",
				"106.1811101, 20.4393353",
				"106.8953972, 20.7979189",
				"108.2523064, 16.030986",
				"106.6593371, 10.7763616",
				"105.7975867, 10.0561455",
			],
			trailer: "cambodialaosvietnamtrailer",
			scorecard: {
				beauty: [2, 4, 6],
				affordability: [9, 10, 8],
				food: [2, 3, 3],
				hospitality: [7, 6, 5],
				safety: [7, 8, 7],
				accessibility: [6, 7, 8],
				video: [5, 5, 5],
			},
			finalScore: 6,
			challenges: [
				"Travellers often don't realize you need a visa for Vietnam. Try to get it early, if not you can pay for corrupt officials to expedite your application but it's often a few hundred USD.",
				"It can be a headache to get to train street in Hanoi, keep trying. Theirs always a cop looking away if you pick your moment.",
			],
			dos: [
				"Spend a few days in Siem Reap (Angkor Wat) Theirs an insane amount to see so take it slow.",
				"Checkout 'Katze' in Hanoi, no spoilers (Unless you watch the video).",
			],
			donts: [
				"You can probably skip Cat Ba island as they've filled the bay in to be replaced with a mall.",
			],
			advice: {
				travelLength: "Each 2 weeks",
				currency:
					"Cambodian Riel KHR / Laotian Kip LAK (USD preferred) / Vietnamese Dong VND",
				season: "March - November",
				dailyBudget: "Cambodia/Laos $15usd / Vietnam $30usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/Asia",
				advice: Advisory.Level1,
			},
			highlights: [
				{
					title: "Train Street",
					timecode: 493,
				},
				{
					title: "Chu Chi Tunnels",
					timecode: 761,
				},
			],
			music: [
				{
					title: "Sympathy for the Devil - The Rolling Stones",
					link: "https://music.youtube.com/watch?v=uWepTCBBnLo&si=jIhgH9y8TyrGEoXL",
				},
				{
					title: "Fortunate Son - Creedance Clearwater",
					link: "https://music.youtube.com/watch?v=r5NzAksjfDI&si=Y32ZC_TEuC5SVn_C",
				},
				{
					title: "Paint It, Black - The Rolling Stones",
					link: "https://music.youtube.com/watch?v=170sceOWWXc&si=M1bNjhSe19-jnFdj",
				},
				{
					title: "Khe Sanh - Cold Chisel",
					link: "https://music.youtube.com/watch?v=ckYN_D1W-Pg&si=NdtlWtblWMrwW-rX",
				},
				{
					title: "We Didn't Start the Fire - Billy Joel",
					link: "https://music.youtube.com/watch?v=55q6jrfBDdk&si=YDoG-rDH4I7Olijb",
				},
			],
			tags: ["Phillip Sgardelis"],
		},
	},
	{
		title: "Taiwan, Hong Kong and Macau",
		year: 2023,
		hostedLink: "taiwanhongkongmacau",
		link: "taiwan-hong-kong-macau",
		backupLink:
			"https://drive.google.com/drive/folders/1hLeWb-uJVG9k68lyrJZ1ambmJcBgAFOA?usp=sharing",
		restricted: false,
		reelLinks: ["https://www.instagram.com/reel/CzTjUurL-5y/"],
		instagramLinks: [
			"https://www.instagram.com/p/CqiBx-QLGMf/?img_index=1",
			"https://www.instagram.com/p/CqkX4dSLqCk/?img_index=1",
			"https://www.instagram.com/p/CqqBXJaJep-/?img_index=1",
			"https://www.instagram.com/p/CqyWFoph6Jq/?img_index=1",
			"https://www.instagram.com/p/Cq0pE9FJtcd/?img_index=1",
			"https://www.instagram.com/p/Cq0vJz4v5Tl/?img_index=1",
			"https://www.instagram.com/p/Cq3MLbyJlQd/?img_index=1",
			"https://www.instagram.com/p/Cq8lp99BCD3/?img_index=1",
			"https://www.instagram.com/p/Cq-ILXzrnjp/?img_index=1",
		],
		extras: {
			subtitles: ["English"],
			countries: [
				{ name: "Taiwan", id: 158 },
				{ name: "Hong Kong", id: 344 },
				{ name: "Macau", id: 446 },
			],
			dots: [
				"114.2050472, 22.227922",
				"113.5550133, 22.1650608",
				"121.5549408, 25.0312923",
				"120.6116624, 24.1720952",
				"120.1835589, 22.9884029",
				"120.3540751, 22.5737423",
				"120.9201048, 23.8485156",
				"121.4968435, 24.8419845",
				"121.5472826, 23.9938735",
				"121.3012758, 24.9956866",
			],
			trailer: "taiwanhongkongmacautrailer",
			scorecard: {
				beauty: [6, 5, 2],
				affordability: [7, 3, 3],
				food: [4, 4, 5],
				hospitality: [5, 5, 5],
				safety: [9, 8, 9],
				accessibility: [10, 9, 6],
				video: [6, 6, 6],
			},
			finalScore: 6,
			challenges: [
				"Due to the expensive housing, many of the hostels are filled with locals which leads to a hostel culture devoid of friendship and connections",
			],
			dos: [
				"Hong Kong has some remarkably amazing hiking, due to the unique zoning laws which keep true vegetation on the cusp of dense civilization.",
			],
			advice: {
				travelLength: "Taiwan: 2 - 3 weeks / HK/Macau: 3 days - 1 week",
				currency: "Taiwan Dollar TWD / Kong Kong Dollar HKD / Macanese Palaca",
				season: "February to November",
				dailyBudget: "Taiwan: $40usd / HK/Macau $150usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/Asia",
				advice: Advisory.Level2,
			},
			music: [
				{
					title: "Xiao Zao Lei (Removed from streaming)",
					link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
				},
				{
					title: "小城夏天 -  小城夏天",
					link: "https://music.youtube.com/watch?v=iWnPpPjxmbw&si=ICMGQ9vBcMNm8pdU",
				},
				{
					title: "Alive - Warbly Jets",
					link: "https://music.youtube.com/watch?v=ESAYXP2YMB0&si=3xiMEOmIxu1dd3OV",
				},
				{
					title: "Kung Fu Fighting - Cee Lo",
					link: "https://music.youtube.com/watch?v=QspjKVTMlL8&si=Nw3Iu4jnKGZ1vQHy",
				},
				{
					title: "Jackie Chan - Tiesto & Dzeko",
					link: "https://music.youtube.com/watch?v=t6vBhvlKxMA&si=wU04dQ9eTMDneJ6C",
				},
			],
		},
	},
	{
		title: "India",
		year: 2023,
		hostedLink: "india",
		link: "india",
		backupLink:
			"https://drive.google.com/drive/folders/19qhQX8VIgFv8KlzSQCSH8FuyI6S9Nj52?usp=sharing",
		restricted: false,
		reelLinks: ["https://www.instagram.com/reel/C2uwpY2LGcS/"],
		instagramLinks: [
			"https://www.instagram.com/p/CrGLo47LBNk/?img_index=1",
			"https://www.instagram.com/p/CrK67cDLP-r/?img_index=1",
			"https://www.instagram.com/p/CrQ5ycepdzf/?img_index=1",
			"https://www.instagram.com/p/CrVxYQFLf6t/?img_index=1",
			"https://www.instagram.com/p/CrbOJJRs4nj/?img_index=1",
			"https://www.instagram.com/p/Crd6nDPvlww/?img_index=1",
			"https://www.instagram.com/p/CrklzD8rMhX/?img_index=1",
			"https://www.instagram.com/p/CroDXezM3-G/?img_index=1",
			"https://www.instagram.com/p/CrwEXR7y_k8/?img_index=1",
			"https://www.instagram.com/p/Cr5hNUxL-V8/?img_index=1",
			"https://www.instagram.com/p/Cr884JABum8/?img_index=1",
			"https://www.instagram.com/p/Cr_1nIPhkw1/?img_index=1",
		],
		extras: {
			countries: [{ name: "India", id: 356 }],
			dots: [
				"76.9182977, 8.517928",
				"76.1662432, 9.9934678",
				"77.2650408, 10.1413235",
				"78.1403999, 9.9284642",
				"78.7532548, 10.7963786",
				"77.3195989, 11.1008938",
				"76.6126657, 12.2977001",
				"77.5737119, 12.9379457",
				"80.1877081, 13.0521174",
				"76.3391967, 14.2223459",
				"76.4487095, 15.3344287",
				"73.8863214, 15.3535456",
				"73.7740246, 18.542804",
				"72.8333449, 19.0743455",
				"75.7235086, 26.9553859",
				"75.7748177, 25.1672332",
				"72.9303318, 26.3065556",
				"77.2071434, 28.6619085",
				"77.9144404, 27.2288484",
				"74.5545067, 26.4893433",
			],
			trailer: "indiatrailer",
			scorecard: {
				beauty: [3],
				affordability: [9],
				food: [3],
				hospitality: [6],
				safety: [3],
				accessibility: [5],
				video: [7],
			},
			finalScore: 7,
			challenges: [
				"Safety is a concern depending on where you are. For example, in the denser poorer north i would recommend traveling alone as a woman. However in the south you'll find the population is dominantly women and so services and culture revolve more around keeping you safe.",
				"You are guaranteed to get food poisoned at some point, simply allow flexibility in your schedule and pack plenty of medicine.",
			],
			dos: [
				"Take the night trains, they're surprisingly comfy and are a great way to cover long distances without needing to check into a hotel.",
			],
			advice: {
				travelLength: "3 - 6 months",
				currency: "Indian Rupee",
				season: "November - March",
				dailyBudget: "$20usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/india",
				advice: Advisory.Level2,
			},
			highlights: [
				{
					title: "Kalaripayattu Martial Arts",
					timecode: 271,
				},
				{
					title: "Cooking Class",
					timecode: 306,
				},
				{
					title: "Ant Soldier ",
					timecode: 890,
				},
			],
			music: [
				{
					title: "Shugal Laga le - Raghu Dixit",
					link: "https://music.youtube.com/watch?v=VOaZTJDRTLI&si=QNR2s1CSVj4V482j",
				},
				{
					title: "ILAHI - Arijit Singh",
					link: "https://music.youtube.com/watch?v=fs_nC2NjzqA&si=nt3ZZyg-h9puMyIt",
				},
				{
					title: "MASTA - Vishal Dadlani",
					link: "https://music.youtube.com/watch?v=S6DhdT0NAzI&si=tg89pvT5S56y3rLD",
				},
				{
					title: "The Jawaani Song - Vishal Shekar",
					link: "https://music.youtube.com/watch?v=S6DhdT0NAzI&si=u2H7XRRXh__TcHjM",
				},
				{
					title: "BIBA - Marshmellow",
					link: "https://music.youtube.com/watch?v=PRsDgXrfNxY&si=r9mzQQM4FQ3XuGKA",
				},
				{
					title: "Billi Billi - Sukhbir & Kumaar",
					link: "https://music.youtube.com/watch?v=A-13hzmVN90&si=u_Lt-08LWLR-srj8",
				},
			],
		},
	},
	{
		title: "Oman",
		year: 2023,
		hostedLink: "oman",
		link: "oman",
		backupLink:
			"https://drive.google.com/drive/folders/1mdXFgZrV2yYX82CafSYsISD47124teHg?usp=sharing",
		restricted: true,
		reelLinks: ["https://www.instagram.com/reel/C4DkLuqJ3AR/"],
		instagramLinks: [
			"https://www.instagram.com/p/CsHbTJ8h78G/?img_index=1",
			"https://www.instagram.com/p/CsNvb55M2t8/?img_index=1",
			"https://www.instagram.com/p/CsTFmJHMw5w/?img_index=1",
		],
		extras: {
			countries: [{ name: "Oman", id: 512 }],
			dots: [
				"54.0297803, 17.0479378",
				"58.5235227, 23.6112576",
				"57.5078059, 22.9499073",
				"59.5099672, 22.5668341",
				"58.1859187, 23.6626784",
			],
			trailer: "omantrailer",
			scorecard: {
				beauty: [3],
				affordability: [2],
				food: [3],
				hospitality: [2],
				safety: [10],
				accessibility: [6],
				video: [4],
			},
			finalScore: 4,
			challenges: [
				"getting around by public transport is honestly an un-fun miserable experience, I highly recommend hiring a car.",
			],
			dos: [
				"Try hiking in a wadi. It combines a mix of shallow swimming and walking, just don't forget to bring plenty of drinking water.",
				"Stay in a dome along the desert, it's a relatively affordable and peaceful experience.",
			],
			advice: {
				travelLength: "2 weeks",
				currency: "Omani Rial OMR",
				season: "October - April",
				dailyBudget: "$200usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/middle-east/oman",
				advice: Advisory.Level1,
			},
			music: [
				{
					title: "Coastline - Hollow Coves",
					link: "https://music.youtube.com/watch?v=f5ydCBPLT4Y&si=sRyqyokBdRQ9fnrO",
				},
				{
					title: "Faster Car - Loving Caliber",
					link: "https://music.youtube.com/watch?v=JI6vIsMu37c&si=Eg4tPw5FygAB4E1w",
				},
				{
					title: "Mess Is Mine - Vance Joy",
					link: "https://music.youtube.com/watch?v=KAh3A_4GVp8&si=cXDFYhva0vu9x3wg",
				},
			],
		},
	},
	{
		title: "Kuwait and Iraqi Kurdistan",
		year: 2023,
		hostedLink: "kuwaitiraq",
		link: "kuwait-iraqi-kurdistan",
		backupLink:
			"https://drive.google.com/drive/folders/13wel5RbzFYBiv4QTA_zgZCtGC07ZrSix?usp=sharing",
		restricted: true,
		reelLinks: ["https://www.instagram.com/reel/C5OA27DJ5Tx/"],
		instagramLinks: [
			"https://www.instagram.com/p/CsW4lzgL_Ec/?img_index=1",
			"https://www.instagram.com/p/CseTQptLmaT/?img_index=1",
			"https://www.instagram.com/p/CshQp_fr_fb/?img_index=1",
			"https://www.instagram.com/p/Csjuc4SrOXF/?img_index=1",
			"https://www.instagram.com/p/CsrDDjhv8s4/?img_index=1",
		],
		extras: {
			countries: [
				{ name: "Kuwait", id: 414 },
				{ name: "Iraq", id: 368 },
			],
			dots: [
				"47.9700175, 29.3764459",
				"44.3006038, 33.3210057",
				"44.4315763, 32.4824578",
				"43.9732965, 36.2215681",
				"45.4514921, 35.5809608",
				"43.0862329, 36.3487664",
				"43.8747656, 36.7424154",
				"44.5334133, 36.6562888",
			],
			trailer: "kuwaitiraqikurdistantrailer",
			scorecard: {
				beauty: [1, 3],
				affordability: [1, 8],
				food: [1, 1],
				hospitality: [4, 8],
				safety: [7, 5],
				accessibility: [8, 5],
				video: [2, 2],
			},
			finalScore: 3,
			challenges: [
				"The Kuwaiti Dinar is the most expensive currency in the world due to their oil exports, don't come poor",
				"The food is some of the worst I've ever experienced, getting a decent feed is hard and the chance of sickness quite high",
			],
			dos: [
				"Speak with the locals in Iraqi Kurdistan. They're incredibly friendly and willing to host. Just make sure to share the love",
			],
			donts: [
				"Don't stay in the Kuwaiti sun too long, it's one of the easiest places in the world to suddenly die of dehydration without ever feeling thirsty",
			],
			advice: {
				travelLength: "Kuwait: 1 day / Iraqi kurdistan: 2 weeks",
				currency: "Kuwaiti Dinar KWD / Iraqi Dinar IQD",
				season: "November - February",
				dailyBudget: "Kuwait: $200usd / Iraqi kurdistan: $40usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/Middle%20East",
				advice: Advisory.Level4,
			},
			highlights: [
				{
					title: "Meet the Kurdish Democratic Party",
					timecode: 155,
				},
			],
			music: [
				{
					title: "Never Ending Song - Conan Gray",
					link: "https://music.youtube.com/watch?v=0KVo9zCPNMY&si=_9CdCeJKb4FYjmlq",
				},
				{
					title: "Mirage - OneRepublic",
					link: "https://music.youtube.com/watch?v=VQYpJc8iq2g&si=FuoUnbgx-MMN-A-g",
				},
				{
					title: "Texas - Magic Man",
					link: "https://music.youtube.com/watch?v=FfG-encCbNA&si=0DwlXQf6Szorxhsq",
				},
			],
			tags: ["Paris Hailwood"],
		},
	},
	{
		title: "Jordan",
		year: 2023,
		hostedLink: "jordan",
		link: "jordan",
		backupLink:
			"https://drive.google.com/drive/folders/1S3pw5ULJD0MWQ_Ro-B9EHt1bdvAGy-S_?usp=sharing",
		restricted: false,
		reelLinks: ["https://www.instagram.com/reel/C750R5uphGc/"],
		instagramLinks: [
			"https://www.instagram.com/p/Csv3RWrszXo/?img_index=1",
			"https://www.instagram.com/p/Cs37edtMV5K/?img_index=1",
			"https://www.instagram.com/p/Cs58X-UpzwX/?img_index=1",
			"https://www.instagram.com/p/Cs5-RJvpXRn/?img_index=1",
			"https://www.instagram.com/p/Cs8X9kSLP7_/?img_index=1",
			"https://www.instagram.com/p/Cs_0-aRPvG5/?img_index=1",
		],
		extras: {
			countries: [{ name: "Jordan", id: 400 }],
			dots: [
				"35.9166585, 31.9375105",
				"35.8417383, 32.5717006",
				"35.5789365, 31.7463543",
				"35.7986956, 31.7140393",
				"35.4794361, 30.3214483",
				"34.9827621, 29.5563168",
				"35.4194184, 29.5604985",
			],
			trailer: "jordantrailer",
			scorecard: {
				beauty: [3],
				affordability: [7],
				food: [6],
				hospitality: [8],
				safety: [10],
				accessibility: [7],
				video: [7],
			},
			finalScore: 7,
			challenges: [
				"Getting between major cities can be a struggle and bus time tables don't always align. I'd recommend hiring a car, not a tour guide",
			],
			dos: [
				"Apply for the Jordan Pass, it comes with entry to most attractions, historical sites and includes your visa for the country",
				"Don't miss the north, plenty of quiet castles and forts from history to explore",
				"Ensure you give Wadi Rum and Petra at least 2 full days each - It's easy to underestimate what you can do",
				"Petra has a back entrance, start here at the 'Monastery' and you'll proceed to work down hill and finish at the famous treasury",
			],
			advice: {
				travelLength: "2 weeks",
				currency: "Jordan Jordanian Dinar",
				season: "March - May or September - November",
				dailyBudget: "$60usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/middle-east/jordan",
				advice: Advisory.Level2,
			},
			highlights: [
				{
					title: "Wadi Rum",
					timecode: 196,
				},
				{
					title: "Arab Freedom Fighters Attack Heritage Train",
					timecode: 355,
				},
				{
					title: "Petra",
					timecode: 511,
				},
			],
			music: [
				{
					title: "Since You Been Gone - Rainbow",
					link: "https://music.youtube.com/watch?v=EGlZ2OPt_b8&si=ef2N94ssvn_CHB2J",
				},
				{
					title: "Life on Mars? - David Bowie",
					link: "https://music.youtube.com/watch?v=Enzxdvo8NOk&si=GCtRpIWCcnyppvbA",
				},
				{
					title: "Scherzo for motorcycle and orchestra - John Williams",
					link: "https://music.youtube.com/watch?v=1IFmRniWa0U&si=odN7pUpca3Yd8YFW",
				},
				{
					title: "Finale & End Credits - Conan Gray",
					link: "https://music.youtube.com/watch?v=l_VfjEmeUWk&si=wEWAb2jDWNi9hcR6",
				},
			],
			extraLinks: [
				{
					title: "Jordan Pass",
					link: "https://www.jordanpass.jo/",
				},
			],
		},
	},
	{
		title: "Saudi Arabia and Bahrain",
		year: 2023,
		hostedLink: "saudiarabia",
		link: "saudi-arabia-bahrain",
		backupLink:
			"https://drive.google.com/drive/folders/1w-woly9RgbllBBRgjj79PMf2RK-_vKzQ?usp=sharing",
		restricted: true,
		reelLinks: ["https://www.instagram.com/reel/C8L4ml_JkSf/"],
		instagramLinks: [
			"https://www.instagram.com/p/CtB7kMjrehP/?img_index=1",
			"https://www.instagram.com/p/CtMUbqlprRL/?img_index=1",
			"https://www.instagram.com/p/CtRlrampitt/?img_index=1",
		],
		extras: {
			countries: [
				{ name: "Saudi Arabia", id: 682 },
				{ name: "Bahrain", id: 48 },
			],
			dots: [
				"39.5478864, 24.5050007",
				"39.2676672, 25.7663355",
				"37.9346763, 26.5857917",
				"39.1829802, 21.5829062",
				"46.6355871, 24.6207393",
				"50.0769037, 26.4395634",
				"50.5872433, 26.230591",
				"50.5157859, 26.0394318",
			],
			trailer: "saudiarabiabahraintrailer",
			scorecard: {
				beauty: [1, 1],
				affordability: [1, 2],
				food: [1, 2],
				hospitality: [1, 4],
				safety: [4, 6],
				accessibility: [1, 2],
				video: [5, 5],
			},
			finalScore: 1,
			challenges: ["Everything in Saudi is a challenge"],
			donts: [
				"Book anything, they will just cancel 10 minutes before it's supposed to happen.",
				"Visit any tourist attractions, they'll most likely just be closed even if it's a lone rock in a desert. Most sites aren't really real and haven't been built yet.",
				"Be adventurous, someone will tell you off. You're not even allowed to walk anti-clockwise around a building.",
				"Expect to get around via taxi, they will just drop you wherever they want if they even come to pick you up in the first place.",
				"Rely on your hotels even being real. Most exist just to route you to a much more expensive one that's the only choice in the area, ie Al Ula",
				"Rely on information from Google Maps, most data like opening hours/days or links are just broken or lies.",
				"Eat the food, it's disgusting unflavored slop.",
				"Take the trains, the windows are completely frosted so you're basically in a submarine",
				"Hike in the desert, it's super easy to get lost even if you can read the stars.",
				"Even go. The Visa alone was $250.",
			],
			advice: {
				travelLength: "Saudi Arabia: 0 days / Bahrain: 2 days",
				currency: "Saudi Riyal SAR / Bahraini Dinar BHD",
				season: "November - February",
				dailyBudget: "$200usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/Middle%20East",
				advice: Advisory.Level2,
			},
			highlights: [
				{
					title: "Indoor Skydiving",
					timecode: 725,
				},
			],
			music: [
				{
					title: "People I Don't Like - UPSAHL",
					link: "https://music.youtube.com/watch?v=EGne6NU1rCc&si=VmokutUeeFlEXM2u",
				},
				{
					title: "Don't Stare At the Sun - Bad Lip Reading",
					link: "https://music.youtube.com/watch?v=kJK-KGbAk_Q&si=w24psaLAakyHXCsC",
				},

				{
					title: "The Fox - Ylvis",
					link: "https://music.youtube.com/watch?v=W20gcM6_UtQ&si=sAzxoeEzviVOOjat",
				},
			],
		},
	},
	{
		title: "Iran",
		year: 2023,
		hostedLink: "iran",
		link: "iran",
		backupLink:
			"https://drive.google.com/drive/folders/1qGisn3RuCffmTbKW4LCR46ZgjYhyneo3?usp=sharing",
		restricted: false,
		reelLinks: ["https://www.instagram.com/reel/C89yh6IS-3R/"],
		instagramLinks: [
			"https://www.instagram.com/p/CtUbIIUrCuB/?img_index=1",
			"https://www.instagram.com/p/CtXWowqpCaG/?img_index=1",
			"https://www.instagram.com/p/CtaALBqLgzO/?img_index=1",
			"https://www.instagram.com/p/CtcU9GaJw7D/?img_index=1",
			"https://www.instagram.com/p/CtkDysGpNU1/?img_index=1",
			"https://www.instagram.com/p/CtmgnktJcUn/?img_index=1",
			"https://www.instagram.com/p/CtrhaHNr2J9/?img_index=1",
		],
		extras: {
			countries: [{ name: "Iran", id: 364 }],
			dots: [
				"52.5227328, 29.5903682",
				"54.3173075, 31.8942272",
				"52.8274893, 29.8742888",
				"53.2019015, 30.1940058",
				"51.6010688, 32.6731975",
				"51.4016968, 35.6989857",
				"52.9056143, 31.9975333",
				"51.3595881, 33.9866399",
				"50.8149663, 34.6571625",
				"49.57653, 37.2547472",
				"49.125899, 37.3572392",
				"46.2204312, 38.0829969",
			],
			trailer: "irantrailer",
			scorecard: {
				beauty: [3],
				affordability: [10],
				food: [3],
				hospitality: [9],
				safety: [3],
				accessibility: [5],
				video: [8],
			},
			finalScore: 7,
			challenges: [
				"Due to Sanctions you cannot use a visa card here, bring crisp USD/EUR and ensure you're getting the black market rate",
				"Americans and brits must have a guide and be under constant supervision while traveling. other nationalities are completely free however",
			],
			dos: [
				"Bring an android phone and install the app 'ShareIt'. In Iran the VPNs are regularly blocked by the government so locals constantly build and share new clients in person to stay ahead and remain connected",
				"Apply for a visa from SurfIran, GetIranVisa & CIBTvisas in advance. The length of stay you can be granted is generally down to your countries relationship with Iran",
			],
			donts: [
				"Even mention Israel. Many people get offended and will report you if overhearing it. Similarly, don't visit Iran if there's even a trace of you having been to Israel",
				"Stick around if there's a crowd forming, ie protests. They quickly turn dangerous and it's largely accepted that unfortunate individuals caught in a bad situation are hurt or killed, simply to make an example",
			],
			advice: {
				travelLength: "1 - 1.5 months",
				currency:
					"Iranian Rial & Toman (1 Tommen = 10 Rials), United States Dollar $USD & Eu Euro €EUR",
				season: "March - May & September - November",
				dailyBudget: "$2-5USD (I'm not kidding)",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/middle-east/iran",
				advice: Advisory.Level3,
			},
			highlights: [
				{
					title: "Pro-Hijab Protests",
					timecode: 111,
				},
				{
					title: "6 Cents Per Litre",
					timecode: 373,
				},
				{
					title: "ZDF Interview",
					timecode: 929,
				},
			],
			music: [
				{
					title: "Take A Walk - Passion Pit",
					link: "https://music.youtube.com/watch?v=v_5P26wMiAo&si=CAs4sE6Q2sJwNqWt",
				},
				{
					title: "All We Know - The Chainsmokers",
					link: "https://music.youtube.com/watch?v=iObcSzYLQQw&si=Gx8m0Epa36XlkVLc",
				},
				{
					title: "Roam - Ryan Harris",
					link: "https://music.youtube.com/watch?v=zlX0bwZCD0k&si=3cZ0PeEMgeazeqVO",
				},
				{
					title: "The Right Attitude",
					link: "https://music.youtube.com/watch?v=yvZwfRhucSU&si=5PGZbqKVZ83Xlq29",
				},
			],
			extraLinks: [
				{
					title: "My Complete Backpacking Persia Guide",
					link: "https://franklin-v-moon.dev/guides/persia-guide",
				},
				{
					title: "Blackmarket USD to Rial Rate",
					link: "https://www.bonbast.com/",
				},
				{
					title: "Travel Insurance",
					link: "https://www.iatitravelinsurance.co.uk/",
				},
				{
					title: "Prior Israel Travel Ban List",
					link: "https://igoogledisrael.com/can-i-visit-arab-countries-with-an-israeli-visa-stamp-in-my-passport/",
				},
			],
			extraVideos: [
				{
					title: "German ZDF Esfahan Interview",
					hostedLink: "iranInterview",
				},
			],
		},
	},
	{
		title: "Armenia, Georgia & Azerbaijan",
		year: 2023,
		hostedLink: "armeniageorgiaazerbaijan",
		link: "armenia-georgia-azerbaijan",
		backupLink:
			"https://drive.google.com/drive/folders/1DogVS8g4liONTD51KvcaVu2XfBrnC_3V?usp=sharing",
		restricted: false,
		reelLinks: ["https://www.instagram.com/reel/C-w6PVhib9V/?hl=en"],
		instagramLinks: [
			"https://www.instagram.com/p/CtupJTxLpN2/?hl=en",
			"https://www.instagram.com/p/CtxSF9Isjco/?hl=en",
			"https://www.instagram.com/p/Ct4xNkmrOpm/?hl=en",
			"https://www.instagram.com/p/Ct7HgwUr25t/?hl=en",
			"https://www.instagram.com/p/Ct-JkPVsuaU/?hl=en",
			"https://www.instagram.com/p/CuDSxN0shnk/?hl=en",
			"https://www.instagram.com/p/CuFqXixr8ES/?hl=en",
			"https://www.instagram.com/p/CuKiuoBLq6p/?hl=en",
			"https://www.instagram.com/p/CuQET6trR_g/?hl=en",
			"https://www.instagram.com/p/CuWSIkQMRzy/?hl=en",
			"https://www.instagram.com/p/CuWWQVoM7FU/?hl=en",
			"https://www.instagram.com/p/CubhrkpMmYm/?hl=en",
		],
		extras: {
			countries: [
				{ name: "Armenia", id: 51 },
				{ name: "Georgia", id: 268 },
				{ name: "Azerbaijan", id: 31 },
			],
			dots: [
				"44.4656725, 40.1677603",
				"45.1152357, 40.3555186",
				"45.2481009, 39.9983325",
				"44.8092629, 41.7078572",
				"44.6230857, 42.7485915",
				"44.521078, 42.4798618",
				"44.1067497, 41.9831997",
				"42.6937596, 42.2755269",
				"43.2905632, 42.2589849",
				"41.6386419, 41.6466977",
				"49.8092218, 40.3713219",
				"49.398643, 40.0906063",
				"48.8358601, 40.7843568",
			],
			trailer: "armeniageorgiaazerbaijantrailer",
			scorecard: {
				beauty: [5, 6, 2],
				affordability: [8, 8, 4],
				food: [5, 9, 3],
				hospitality: [8, 6, 6],
				safety: [7, 7, 7],
				accessibility: [6, 6, 3],
				video: [6, 8, 7],
			},
			finalScore: 7,
			challenges: [
				"Getting around Azerbaijan can be quite a challenge, similar to Turkey the taxi drivers are very likely to scam and misdirect you at every chance",
			],
			dos: [
				"If you're heading to Kazakhstan you can take a ferry from Baku to Aktau over the Caspian Sea",
				"Make sure you visit as many of the abandoned palaces in Georgia's Tskaltubo before they're all blocked off, renovated or demolished. You can always find a way in if you search hard enough.",
			],
			donts: [
				"If visiting Georgia's Tskaltubo, do not force your way into any locked apartments as they are likely occupied.",
			],
			advice: {
				travelLength: "1 - 1.5 months",
				currency: "Armenian DRAM, Georgian Lati GEL, Azerbaijani Manat AZN",
				season: "July & August",
				dailyBudget: "$30-50 USD",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/Europe",
				advice: Advisory.Level1,
			},
			highlights: [
				{
					title: "Bad Date",
					timecode: 151,
				},
				{
					title: "Palestine & Australian National Anthem",
					timecode: 367,
				},
				{
					title: "Stalin's House",
					timecode: 627,
				},
				{
					title: "Tskaltubo - Abandoned Palaces",
					timecode: 927,
				},
				{
					title: "Mud Volcanoes",
					timecode: 1134,
				},
			],
			music: [
				{
					title: "Kaleidoscope - A Great Big World",
					link: "https://music.youtube.com/watch?v=V7JMJPhO5LA&si=eKTTgWDY5QHZh6Q3",
				},
				{
					title: "Enjoy The Ride - Krewella",
					link: "https://music.youtube.com/watch?v=MU8vEVDuR_M&si=6_V6BPI3ub4QYiQK",
				},
				{
					title: "No Stress - Molly Moore",
					link: "https://music.youtube.com/watch?v=9fsaUjUkhqI&si=2B4NLzMOJuJzkTRG",
				},
				{
					title: "Georgia - Vance Joy",
					link: "https://music.youtube.com/watch?v=H8MJ63XScKc&si=0NGNazF6fyFxM2cS",
				},
				{
					title: "Don't Stop Me Now - Queen",
					link: "https://music.youtube.com/watch?v=CczcMarUoVk&si=W_ka2l6DbDU6J_Uy",
				},
			],
			extraVideos: [
				{
					title: "Meeting Aengus Neaves - Cycling Mongolia to Scotland",
					hostedLink: "angusneavesAzerbaijan",
				},
				{
					title: "Endorsing a Random Baku Mobile Store",
					hostedLink: "azerbaijanStoreEndoresment",
				},
			],
			tags: ["Adam Melander"],
		},
	},
	{
		title: "Greece",
		year: 2023,
		hostedLink: "greece",
		link: "greece",
		backupLink:
			"https://drive.google.com/drive/folders/1fESHg-DLWm-QOZhkmBkepQAUaapIG_ku?usp=sharing",
		restricted: false,
		reelLinks: ["https://www.instagram.com/reel/C_PcOfOCX4E/?hl=en"],
		instagramLinks: [
			"https://www.instagram.com/p/CufoGNOsExu/?hl=en",
			"https://www.instagram.com/p/CuklIluLnZE/?hl=en",
			"https://www.instagram.com/p/CuknIYYrTRi/?hl=en",
			"https://www.instagram.com/p/Cup18pisDpr/?hl=en",
			"https://www.instagram.com/p/CutX6yNsmrW/?hl=en",
			"https://www.instagram.com/p/CuxVBypLGrt/?hl=en",
			"https://www.instagram.com/p/CuxaFY_rTD3/?hl=en",
			"https://www.instagram.com/p/Cu1rOL5M2B5/?hl=en",
			"https://www.instagram.com/p/Cu5JTCbrApq/?hl=en",
		],
		extras: {
			countries: [{ name: "Greece", id: 300 }],
			dots: [
				"23.6560308, 37.9648202",
				"25.0785009, 35.3263313",
				"25.4152717, 36.4263712",
				"28.1934233, 36.4361081",
			],
			trailer: "greecetrailer",
			scorecard: {
				beauty: [6],
				affordability: [4],
				food: [10],
				hospitality: [6],
				safety: [10],
				accessibility: [9],
				video: [10],
			},
			finalScore: 9,
			dos: [
				"Checkout Crete. Raki here is untaxed and therefore cheaper than water, they literally give it away with every meal.",
			],
			donts: [
				"Spend too much time in Santorini. You can do most of it in a day but it's extremely expensive and there's better places",
				"Never eat at a restaurant where there's someone out the front trying to lure you in. If it's good they don't need to do that",
			],
			advice: {
				travelLength: "1 - 3 months",
				currency: "European Euro EUR",
				season: "April - June",
				dailyBudget: "",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/europe/greece",
				advice: Advisory.Level1,
			},
			highlights: [
				{
					title: "Crete Nightlife",
					timecode: 279,
				},
				{
					title: "Frankie Jr.",
					timecode: 377,
				},
				{
					title: "Santorini",
					timecode: 590,
				},
			],
			music: [
				{
					title: "Greased Lightnin' - John Travolta & Jeff Conaway",
					link: "https://music.youtube.com/watch?v=Y1ChbwFlyuE&si=v2IzEFOWG0Dg4JPy",
				},
				{
					title: "Yakety Yak - The Coasters",
					link: "https://music.youtube.com/watch?v=zokNDFo1z7I&si=8BdR2fc6OHwrl2G_",
				},
				{
					title: "Johnny B Goode - Chuck Berry",
					link: "https://music.youtube.com/watch?v=-k2q31pWZzg&si=umA9UzsxnbI_snaK",
				},
				{
					title: "Mamma Mia - ABBA",
					link: "https://music.youtube.com/watch?v=KMViJKmAV4M&si=qN_ll38hcDWR8NK6",
				},
				{
					title: "Crocodile Rock - Elton John",
					link: "https://music.youtube.com/watch?v=75r0nQu-hMs&si=sNEeLlhpJ_K0CQJ3",
				},
			],
			tags: ["Phillip Sgardelis", "Claire Dubouilh Marino"],
		},
	},
	{
		title: "Turkey",
		year: 2023,
		hostedLink: "turkey",
		link: "turkey",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/Cu9PmFaLhfp/?hl=en",
			"https://www.instagram.com/p/CvFEUc1sqd7/?hl=en",
			"https://www.instagram.com/p/CvQnIUlNDkk/?hl=en",
			"https://www.instagram.com/p/CvRpULzsPWw/?hl=en",
			"https://www.instagram.com/p/CvVZxBmrnNO/?hl=en",
			"https://www.instagram.com/p/CvYKenvMW31/?hl=en",
			"https://www.instagram.com/p/CvcCKJzMUAD/?hl=en",
			"https://www.instagram.com/p/CviNxqQrVSL/?hl=en",
		],
		backupLink:
			"https://drive.google.com/drive/folders/1XCmnocL818puHIMOQHp2jxK0YomOn8Nd?usp=sharing",
		reelLinks: ["https://www.instagram.com/reel/C_cuUwoigGb/?hl=en"],
		extras: {
			countries: [{ name: "Turkey", id: 792 }],
			dots: [
				"30.7149225, 36.9561559",
				"27.0573446, 38.4349758",
				"26.2591303, 40.2627411",
				"28.864471, 41.0579071",
				"35.2943507, 37.0224534",
				"28.3962838, 36.8600149",
				"32.6870608, 39.9924669",
			],
			trailer: "turkeytrailer",
			scorecard: {
				beauty: [4],
				affordability: [6],
				food: [4],
				hospitality: [5],
				safety: [6],
				accessibility: [7],
				video: [5],
			},
			finalScore: 5,
			challenges: [
				"Taxi drivers in Turkey are something else. Never trust the driver, if you know they're going the wrong way don't be afraid to jump out and if they decide to double the agreed-upon price after you've arrived, expect the confrontation to become physical.",
			],
			dos: [
				"Find accommodation on the 'Asia' side of Istanbul, the district of Kadikoy. You can still see all the famous things of the 'Europe' side but save so much on money and the nightlife is best on the Asia anyway.",
				"Negotiate locally for the hot air balloons in Cappadocia. You can secure a half price discount the night before if there's been a string of good weather days",
			],
			advice: {
				travelLength: "1 month",
				currency: "Turkish Lira TRY",
				season: "March - May",
				dailyBudget: "$50 - 150usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/europe/turkiye",
				advice: Advisory.Level2,
			},
			highlights: [
				{
					title: "Taxi Driver Brawl",
					timecode: 250,
				},
				{
					title: "Gallipoli",
					timecode: 402,
				},
				{
					title: "Hot Air Balloons",
					timecode: 677,
				},
			],
			music: [
				{
					title: "Yarina Kalir, Yanina Kalmaz - Ugur Isilak",
					link: "https://music.youtube.com/watch?v=Q9eyUK5uCDs&si=KKal9phcleMA82dj",
				},
				{
					title: "Bangir Bangir - Gulsen",
					link: "https://music.youtube.com/watch?v=hXJGmGZMV84&si=Ho8pm-5xjyAv0jC2",
				},
				{
					title: "It's a Long Way To Tipperary - Nathan Lay",
					link: "https://music.youtube.com/watch?v=gs5IH76mwCM&si=Uak4Azo-CJZMBrYq",
				},
				{
					title: "Won't Let This Moment Pass Us By - Benji Jackson",
					link: "https://music.youtube.com/watch?v=YUdx9FgId0A&si=Od7XrgsOnVP-39Dk",
				},
				{
					title: "Into a Fantasy - Alexander Rybak",
					link: "https://music.youtube.com/watch?v=tU7C8od6eSk&si=Do4KW0VTc57Dcn7P",
				},
			],
			tags: ["Phillip Sgardelis"],
		},
	},
	{
		title: "Lebanon",
		year: 2023,
		hostedLink: "lebanon",
		link: "lebanon",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/CvspxJLrFVg/?hl=en",
			"https://www.instagram.com/p/CvzNnEssv_r/?hl=en",
			"https://www.instagram.com/p/CvzO2Pxs0os/?hl=en",
			"https://www.instagram.com/p/Cv0gI5yLV3q/?hl=en",
		],
		backupLink:
			"https://drive.google.com/drive/folders/1OToOEBqXkFSJTHRliyt8B2o-LqUKgKqO?usp=sharing",
		reelLinks: ["https://www.instagram.com/reel/C_lNBtKCH0H/?hl=en"],
		extras: {
			countries: [{ name: "Lebanon", id: 422 }],
			dots: [
				"35.5041623, 33.8926993",
				"35.3747353, 33.5637943",
				"35.5018158, 33.3826693",
				"35.6469352, 34.1220075",
				"35.8107815, 34.4445262",
				"36.1963247, 34.0053619",
				"35.8988111, 33.8473693",
			],
			trailer: "lebanontrailer",
			scorecard: {
				beauty: [3],
				affordability: [8],
				food: [9],
				hospitality: [6],
				safety: [5],
				accessibility: [5],
				video: [2],
			},
			finalScore: 3,
			challenges: [
				"Hezbollah forces are dotted around the country and in Beirut. Generally they'll leave you alone but you'll find that their presence gets in the way of whatever you're trying to do.",
			],
			dos: [
				"Go clubbing. Lebanon has one of the most fun and exciting night life's out there, everyone interacts and has fun together.",
			],
			donts: [
				"Use the ATMs. The official conversion rate of Lebanese pounds is atrocious. Instead bring cash and exchange with stores directly at the black market rate.",
				"Discuss sensitive topics if you're unfamiliar with the person. Lebanon is outrageously diverse in terms of religion and nationality. There are floods of Syrian refugees and struggling folks so you never know who's been affected by what.",
			],
			advice: {
				travelLength: "1 - 2 weeks",
				currency: "Lebanese Pound LPB",
				season: "April - November",
				dailyBudget: "$10 - 15usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/middle-east/lebanon",
				advice: Advisory.Level4,
			},
			highlights: [
				{
					title: "Meet Hezbollah",
					timecode: 256,
				},
			],
			music: [
				{
					title: "New Perspective - Noah Kahan",
					link: "https://music.youtube.com/watch?v=9u3OuJTS4hc&si=oqnbNVCkUC85tH9y",
				},
				{
					title: "Shotgun - George Ezra",
					link: "https://music.youtube.com/watch?v=nS7Yoj8qOwU&si=qG8EhiRjc3NxUjRO",
				},
			],
		},
	},
	{
		title: "Syria",
		year: 2023,
		hostedLink: "syria",
		link: "syria",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/Cv66XjcLuCI/?hl=en",
			"https://www.instagram.com/p/Cv9eJaMsQ1o/?hl=en",
			"https://www.instagram.com/p/CwCTJLKMRo0/?hl=en",
			"https://www.instagram.com/p/CwF09q0spyl/?hl=en",
			"https://www.instagram.com/p/CwNnPkVMIUc/?hl=en",
		],
		backupLink:
			"https://drive.google.com/drive/folders/1SvQ3x2YGW2ibSM3t-kx_gRMiAYf_cPsi?usp=sharing",
		reelLinks: ["https://www.instagram.com/reel/DAGBpdVCaEJ/?hl=en"],
		extras: {
			countries: [{ name: "Syria", id: 760 }],
			dots: [
				"36.2680355, 33.519373",
				"36.4736162, 32.5156196",
				"38.2808194, 34.555963",
				"36.7097031, 34.7226419",
				"36.7097031, 34.0369212",
				"36.7311173, 35.1523955",
				"37.1337048, 36.2198751",
				"35.8659837, 34.9310539",
				"36.489283, 34.8951282",
			],
			trailer: "syriatrailer",
			scorecard: {
				beauty: [7],
				affordability: [10],
				food: [10],
				hospitality: [8],
				safety: [7],
				accessibility: [7],
				video: [10],
			},
			finalScore: 10,
			dos: ["Eat and drink everything."],
			donts: [
				"The Kim Jong-il park while fascinating is literally just a patch of grass.",
			],
			advice: {
				travelLength: "3 - 5 weeks",
				currency: "Syrian pound SYP",
				season: "March - May",
				dailyBudget: "$5 - 10usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/middle-east/syria",
				advice: Advisory.Level4,
			},
			highlights: [
				{
					title: "Lost in Damascus",
					timecode: 214,
				},
				{
					title: "Aramaic - Jesus Native Language",
					timecode: 359,
				},
				{
					title: "Maramarita Festival",
					timecode: 462,
				},
				{
					title: "Aleppo",
					timecode: 571,
				},
				{
					title: "Taylor Swift Concert",
					timecode: 730,
				},
			],
			music: [
				{
					title: "Viva La Vida - Coldplay",
					link: "https://music.youtube.com/watch?v=3a-q7vPa-UU&si=Hf-IwDnXrKqdy_pv",
				},
				{
					title: "Rasputin - Boney M",
					link: "https://music.youtube.com/watch?v=5Z0dxsFmX7c&si=3jhbv2Jfa5yxyZmo",
				},
				{
					title: "Castle On The Hill - Ed Sheeren",
					link: "https://music.youtube.com/watch?v=wqlTrBCNRiY&si=RYn0NlDrbIZBujp8",
				},
				{
					title: "Hard Sometimes - Ruel",
					link: "https://music.youtube.com/watch?v=OA_Auja3wNQ&si=pcy6uEIeHjJ_pM7c",
				},
				{
					title: "Blank Space - Taylor Swift",
					link: "https://music.youtube.com/watch?v=dC9QIUKviJU&si=Z0Jx7lHOe3mJh0-o",
				},
			],
			tags: ["Paris Hailwood"],
		},
	},
	{
		title: "Cyprus",
		year: 2023,
		hostedLink: "cyprus",
		link: "cyprus",
		restricted: false,
		reelLinks: [
			"https://www.instagram.com/reel/DAIpVj3iUJI/?igsh=MXY5cjUzZHF3bmFvcA==",
		],
		backupLink:
			"https://drive.google.com/drive/folders/1U8dmbaKFVANjIbDswF4bD-JIwKgraJw3?usp=sharing",
		instagramLinks: [
			"https://www.instagram.com/p/CwTBSZ8rP6c/?hl=en",
			"https://www.instagram.com/p/CwVuLVvrgWP/?hl=en",
		],
		extras: {
			countries: [{ name: "Cyprus", id: 196 }],
			dots: [
				"33.0135165, 34.6889711",
				"33.6220498, 34.9232435",
				"33.4838481, 35.0510792",
				"33.9274311, 35.1203921",
			],
			trailer: "cyprustrailer",
			scorecard: {
				beauty: [4],
				affordability: [5],
				food: [8],
				hospitality: [7],
				safety: [8],
				accessibility: [6],
				video: [3],
			},
			finalScore: 4,
			challenges: [
				"Each side of Cyprus uses different currencies, the south uses Euros and the north the Turkish Lira.",
			],
			advice: {
				travelLength: "2 weeks",
				currency: "South: European Union Euro EUR / North: Turkish Lira TL",
				season: "May - July",
				dailyBudget: "$80usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/europe/cyprus",
				advice: Advisory.Level2,
			},
			highlights: [
				{
					title: "Wind Surfing",
					timecode: 36,
				},
				{
					title: "Ghost City",
					timecode: 112,
				},
			],
			music: [
				{
					title: "Gone - Jr Jr",
					link: "https://music.youtube.com/watch?v=uQp8xxBp4Pw&si=iY7EUR_z4qMO4m-I",
				},
			],
		},
	},
	{
		title: "Israel & Palestine",
		year: 2023,
		hostedLink: "israelpalestine",
		link: "israel-and-palestine",
		restricted: true,
		instagramLinks: [
			"https://www.instagram.com/p/CwYWLKNr2nj/?hl=en",
			"https://www.instagram.com/p/CwfOOKisfk6/?hl=en",
			"https://www.instagram.com/p/Cwk0xLwsCd_/?hl=en",
			"https://www.instagram.com/p/CwnqtIaLVUC/?hl=en",
			"https://www.instagram.com/p/CwuCqhUMNAd/?hl=en",
			"https://www.instagram.com/p/Cwzr9nZLCDu/?hl=en",
		],
		backupLink:
			"https://drive.google.com/drive/folders/1_CFYkAQu2S0a26A0V6vibE6-t94rZSOW?usp=sharing",
		reelLinks: ["https://www.instagram.com/reel/DASgqv-CzW-/?hl=en"],
		extras: {
			countries: [
				{ name: "Israel", id: 376 },
				{ name: "Palestine", id: 275 },
			],
			dots: [
				"34.7732745, 32.0832544",
				"35.211861, 31.7825255",
				"35.1899459, 31.6623362",
				"35.1685797, 31.9779876",
				"34.6080854, 31.5452129",
				"34.9870801, 32.8204118",
				"34.8531202, 32.3319704",
				"35.1308176, 33.0371201",
				"35.5017836, 32.793985",
				"35.6829508, 33.2145115",
				"35.2709017, 32.661255",
			],
			trailer: "israelpalestinetrailer",
			scorecard: {
				beauty: [4, 3],
				affordability: [5, 5],
				food: [8, 2],
				hospitality: [3, 6],
				safety: [7, 6],
				accessibility: [8, 3],
				video: [8, 8],
			},
			finalScore: 8,
			challenges: [
				"Israeli border security is fierce. Many travelers are fine, but if you're solo it's likely you will be searched and questioned for hours. Leave extra time.",
			],
			dos: [
				"Cross into Bethlehem on foot and get a day trip with any taxi drivers. First and foremost they want you to understand their circumstances.",
			],
			donts: [
				"Cross the Jordanian border if you plan to visit a long list of other Arab countries. Even though Israel does not stamp your passport, the Jordanian land border stamp will indicate you visited Israel - In Lebanon for example, this would get you arrested.",
				"Rent a car in Israel then drive it into Palestine. The Israeli numberplate will get your car targeted.",
			],
			advice: {
				travelLength: "2 - 4 weeks",
				currency: "Israeli Shekel (both)",
				season: "April - November",
				dailyBudget: "$100usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/middle-east/israel-and-occupied-palestinian-territories",
				advice: Advisory.Level4,
			},
			highlights: [
				{
					title: "Bethlehem",
					timecode: 134,
				},
				{
					title: "How The Sun Works",
					timecode: 365,
				},
				{
					title: "Mount Temptation",
					timecode: 495,
				},
			],
			music: [
				{
					title: "Bad Liar - Imagine Dragons",
					link: "https://music.youtube.com/watch?v=I203G1sMGDg&si=C9OVxBqSS-ey6T5l",
				},
				{
					title: "5 Foot 9 - Tyler Hubbard",
					link: "https://music.youtube.com/watch?v=K0y8z5jIm3U&si=GmWovi4l1HwiRngf",
				},
				{
					title: "Chemical - Post Malone",
					link: "https://music.youtube.com/watch?v=cEGG77nmrTI&si=O6YFTXRcS8ZwVoux",
				},
				{
					title: "Purple - Hollow Coves",
					link: "https://music.youtube.com/watch?v=KQR03L13SkI&si=RMj3p-kBL51BPmju",
				},
			],
			extraLinks: [
				{
					title: "Countries You Cannot Visit After Israel",
					link: "https://www.quora.com/What-countries-can-you-not-visit-after-going-to-Israel",
				},
			],
		},
	},
	{
		title: "Philippines & Brunei",
		year: 2024,
		hostedLink: "philippinesbrunei",
		link: "philippines-and-brunei",
		restricted: true,
		instagramLinks: [
			"https://www.instagram.com/p/C0qMrfyrRhi/?hl=en",
			"https://www.instagram.com/p/C1EZPPPrN87/?hl=en",
			"https://www.instagram.com/p/C1Q2UQcLqS-/?hl=en",
		],
		reelLinks: ["https://www.instagram.com/reel/DAWBdOpC00S/?hl=en"],
		backupLink:
			"https://drive.google.com/drive/folders/1B2LnxZODyNkqD3TKdZg9PBc0qe0fvXbA?usp=sharing",
		extras: {
			countries: [
				{ name: "Philippines", id: 608 },
				{ name: "Brunei", id: 96 },
			],
			dots: [
				"120.9197082, 14.6137156",
				"123.8940163, 10.3185587",
				"123.3777416, 9.9723117",
				"114.9323342, 4.8999228",
				"118.7409538, 9.758793",
			],
			trailer: "philippinesbruneitrailer",
			scorecard: {
				beauty: [3, 3],
				affordability: [7, 4],
				food: [1, 2],
				hospitality: [6, 4],
				safety: [7, 7],
				accessibility: [6, 6],
				video: [6, 6],
			},
			finalScore: 6,
			challenges: [
				"Manilla is a hellish city with some truly awful congestion. Many taxi scams exist, particularly the 'airport bus' that you can never rely on.",
			],
			dos: [
				"Give the Philippines a huge amount of time. Each island has so much to offer, think of it like a much bigger Greek archipelago.",
			],
			donts: ["Eat the eggs called 'Balut. Or do, it's your life."],
			advice: {
				travelLength: "Philippines: 1 - 2 months / Brunei 2 - 3 days",
				currency: "Philippine Peso PHP / Brunei Dollar BND",
				season: "December - February",
				dailyBudget: "Philippines: $20usd / Brunei: $40usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/Asia",
				advice: Advisory.Level2,
			},
			music: [
				{
					title: "Manila - Ray Dalton",
					link: "https://music.youtube.com/watch?v=qHhQwoDIDTI&si=uT-MgUZBD9bSeo0S",
				},
				{
					title: "Small Talk - Call Security",
					link: "https://music.youtube.com/watch?v=x-97hc4kIlE&si=xRSvnyP26t4ClH6V",
				},
			],
			extraVideos: [
				{
					title: "Original Philippines 2020 Travel Video",
					hostedLink: "philippines",
				},
			],
			tags: ["Adam Melander"],
		},
	},
	{
		title: "Timor-Leste",
		year: 2024,
		hostedLink: "timorleste",
		link: "timor-leste",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/C-RGiELTbxA/?hl=en",
			"https://www.instagram.com/p/C-U4hPnzsoJ/?hl=en",
			"https://www.instagram.com/p/C-ZpKlvzLk3/?hl=en",
		],
		reelLinks: ["https://www.instagram.com/reel/DAkVgM9i5tf/?hl=en"],
		backupLink:
			"https://drive.google.com/drive/folders/1maUl4djBYlTRbgBo7WrUQYfB8Xdc0mrT?usp=sharing",
		extras: {
			countries: [{ name: "Timor-Leste", id: 626 }],
			dots: ["125.5603, -8.5569"],
			trailer: "timorlestetrailer",
			scorecard: {
				beauty: [3],
				affordability: [6],
				food: [3],
				hospitality: [7],
				safety: [7],
				accessibility: [3],
				video: [8],
			},
			finalScore: 6,
			challenges: [
				"There is almost no tourism infrastructure except for dive centers.",
				"The roads are almost nonexistent with potholes regularly swallowing up whole motorbikes. It's fun but ensure ample time and energy",
			],
			dos: [
				"Spend a few days at 'Barry's Place' in Atauro. He's amazing and there's a lot to do surprisingly",
			],
			advice: {
				travelLength: "1 week",
				currency: "United States Dollar $USD",
				season: "May - November",
				dailyBudget: "$20usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/timor-leste",
				advice: Advisory.Level2,
			},
			highlights: [
				{
					title: "Rural Breakdown",
					timecode: 318,
				},
				{
					title: "Atauro Flight",
					timecode: 419,
				},
				{
					title: "Crab Rave",
					timecode: 495,
				},
			],
			music: [
				{
					title: "C'est La Vie - Yung Gravy",
					link: "https://music.youtube.com/watch?v=lHMzHNxkcfE&si=mpjqGMSLjCm4Ie41",
				},
				{
					title: "Married Life - Michael Giacchino",
					link: "https://music.youtube.com/watch?v=S3jmcjyzRI0&si=JLhIzS2EhqnZbeX8",
				},
				{
					title: "The Nosebleed Section - Hilltop Hoods",
					link: "https://music.youtube.com/watch?v=1PgvxPCLQzw&si=vgyrqO9FUsA3sEWN",
				},
				{
					title: "I Don't Wanna Wait - David Ghuetta & One Republic",
					link: "https://music.youtube.com/watch?v=yjNJLr0nX6U&si=_b5mufidUj6lOgtA",
				},
			],
			extraLinks: [
				{
					title: "Days and Ways to Atauro",
					link: "https://ataurotourism.org/plan-your-trip/getting-here/",
				},
			],
		},
	},
	{
		title: "Bangladesh",
		year: 2024,
		hostedLink: "bangladesh",
		link: "bangladesh",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DCOMqWmJ4X5/?hl=en&img_index=1",
			"https://www.instagram.com/p/DCUWQ4ohBra/?hl=en&img_index=1",
			"https://www.instagram.com/p/DCWDQIBp3e8/?hl=en&img_index=1",
			"https://www.instagram.com/p/DCYTMYWJ4s6/?hl=en&img_index=1",
			"https://www.instagram.com/p/DCbE7AzJtvw/?hl=en&img_index=1",
		],
		reelLinks: ["https://www.instagram.com/reel/DDwCngSJmuq/?hl=en"],
		backupLink:
			"https://drive.google.com/drive/folders/1_D1GjrhBz6rtuw8-4xNWFXlxmUi5axpZ?usp=sharing",
		extras: {
			countries: [{ name: "Bangladesh", id: 50 }],
			dots: [
				"91.7753314, 22.2978505",
				"90.3782101, 22.7334933",
				"89.3164701, 21.9476955",
				"90.369175, 23.7907201",
			],
			trailer: "bangladeshtrailer",
			scorecard: {
				beauty: [1],
				affordability: [9],
				food: [1],
				hospitality: [8],
				safety: [2],
				accessibility: [1],
				video: [10],
			},
			finalScore: 6,
			challenges: [
				"The food is straight-up not fit for animal nor human consumption. Everything, even KFC, gave me food poisoning. Stick to Oreos and potato crisps.",
				"Getting around is very hard, you can't really book anything online and there's no such thing as a schedule. Just ask around until a solution presents itself but that does mean you can commute in crazy unexpected ways.",
			],
			dos: [
				"Train surf in Dhaka. It's a thrilling experience and nearing its expected end. Simply try to sneak on the roof when no guards are watching and enjoy the ride.",
			],
			donts: [
				"Solo travel as a woman, even a group of women I would not suggest. Many of the locals have no concept of personal space, they will crowd around you and stare, touch, help themselves to what's in your pocket and even I, a 6-foot man, was sexually harassed multiple times",
			],
			advice: {
				travelLength: "2 weeks",
				currency: "Bangladeshi Taka BDT",
				season: "December - March",
				dailyBudget: "$25usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/bangladesh",
				advice: Advisory.Level3,
			},
			highlights: [
				{
					title: "Sexually Harassed",
					timecode: 331,
				},
				{
					title: "Truck Hitchhiking",
					timecode: 373,
				},
				{
					title: "Barishal University Presentation",
					timecode: 514,
				},
				{
					title: "Train Surfing",
					timecode: 866,
				},
			],
			music: [
				{
					title: "It Is What It Is - Jenna Raine",
					link: "https://music.youtube.com/watch?v=VLObcolZ6jI&si=8ScTUtHWCfNM7Qjn",
				},
				{
					title: "Beautiful Life - Now United",
					link: "https://music.youtube.com/watch?v=CuOJOtbw0vs&si=Sa_cBseJU6RbI3rd",
				},
				{
					title: "Modern Art - Black Lips",
					link: "https://music.youtube.com/watch?v=9Od7tvXYx60&si=HB5Zuoc9NfGqBRUm",
				},
				{
					title: "We Like To Party - Vengaboys",
					link: "https://music.youtube.com/watch?v=KRQPDlKoaWk&si=2TGZKXw_tebJ7ukn",
				},
			],
			extraLinks: [
				{
					title: "Guest Speaking At Barishal University",
					link: "https://www.facebook.com/share/p/18bAX5KRd2/",
				},
			],
			tags: ["Adam Melander"],
		},
	},
	{
		title: "Bhutan & East India",
		year: 2024,
		hostedLink: "bhutan",
		link: "bhutan-and-east-india",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DCdj2OeJbW9/?hl=en&img_index=1",
			"https://www.instagram.com/p/DCmM-vNh-Dt/?hl=en&img_index=1",
			"https://www.instagram.com/p/DCnqTo-pa5L/?hl=en&img_index=1",
			"https://www.instagram.com/p/DCqHnMPBcUE/?hl=en&img_index=1",
			"https://www.instagram.com/p/DCxxx0aBJBv/?hl=en&img_index=1",
		],
		reelLinks: ["https://www.instagram.com/reel/DEAUDrrJPIk/?hl=en"],
		backupLink:
			"https://drive.google.com/drive/folders/1p724j3uqLAlkelWtiekMf1LUhbpzw-Jb?usp=sharing",
		extras: {
			countries: [
				{ name: "India", id: 356 },
				{ name: "Bhutan", id: 64 },
			],
			dots: [
				"88.2848715, 22.5854749",
				"88.3822547, 26.7530429",
				"88.5235678, 27.3299305",
				"89.2944985, 26.8490568",
				"89.5936417, 27.4791973",
				"90.3232139, 27.6205904",
			],
			trailer: "bhutaneastindiatrailer",
			deductCountryCount: 1,
			scorecard: {
				beauty: [10, 3],
				affordability: [9, 1],
				food: [3, 3],
				hospitality: [6, 4],
				safety: [5, 10],
				accessibility: [6, 1],
				video: [7, 7],
			},
			finalScore: 5,
			challenges: [
				"Bhutan essentially forces tourists to hire a guide and driver. Technically you can explore Paro and Thimphu without one but you MUST fly in to the airport, don't try to get there via car.",
			],
			dos: [
				"Travel Bhutan in the off or shoulder season when the SDF is $100 per day instead of $250.",
				"Rent a Himalayan motorbike and enjoy the pure peace that is the twisting yet safe and clean roads of Dochula Pass.",
			],
			donts: [
				"Try to avoid hiring a guide. They kind of suck and make the experience worse but without one many things become locked off and locals still won't engage with you.",
			],
			advice: {
				travelLength: "5 days or 2 weeks if hiking",
				currency: "Bhutanese Ngultrum BTN & Indian Rupee (Accepted in Bhutan)",
				season: "March - May",
				dailyBudget: "$20USD + $100/250USD Daily SDF",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/bhutan",
				advice: Advisory.Level1,
			},
			highlights: [
				{
					title: "Diwali Festival",
					timecode: 219,
				},
				{
					title: "National Archery Competition",
					timecode: 511,
				},
				{
					title: "First Tattoo",
					timecode: 773,
				},
			],
			music: [
				{
					title: "Jag Changa - Raghu Dixit",
					link: "https://music.youtube.com/watch?v=8LIk4sHswiM&si=PZrhB6F95D7F6hgg",
				},
				{
					title: "Send Me On My Way - Rusted Root",
					link: "https://music.youtube.com/watch?v=ZS4m67ElJzU&si=6H-gtf5tsV7Jc9yt",
				},
				{
					title: "A Little Bit Happy - TALK",
					link: "https://music.youtube.com/watch?v=Dr74mEbAtL4&si=ImwQlgw7gKKEzNDF",
				},
				{
					title: "Just A Simple Monk - Jeremy Zuckerman",
					link: "https://music.youtube.com/watch?v=qPw89MgOBvw&si=AHZ0qrVz-ZcFfNLT",
				},
				{
					title: "Avatar The Last Airbender Theme - Samuem Kim",
					link: "https://music.youtube.com/watch?v=BToxRk8X3n8&si=lyKeDvD2I5AUoluq",
				},
			],
			tags: ["Adam Melander"],
		},
	},
	{
		title: "Maldives & Sri Lanka",
		year: 2024,
		hostedLink: "maldivessrilanka",
		link: "maldives-and-sri-lanka",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DEyptuVJGbk/?hl=en&img_index=1",
			"https://www.instagram.com/p/DE6s6JFpJ6L/?hl=en&img_index=1",
		],
		backupLink:
			"https://drive.google.com/drive/folders/1z5GgatabgWeQEKrbZkZZDSOCS_xuEV6r?usp=sharing",
		extras: {
			countries: [
				{ name: "Maldives", id: 462 },
				{ name: "Sri Lanka", id: 144 },
			],
			dots: [
				"73.5131624, 4.1910875",
				"73.5810167, 2.9414561",
				"79.8638579, 6.9650446",
				"80.8052647, 6.946649",
				"80.5970248, 8.0563414",
				"81.0468314, 6.1610643",
				"79.7879799, 8.2838715",
			],
			trailer: "maldivessrilankatrailer",
			scorecard: {
				beauty: [5, 3],
				affordability: [4, 8],
				food: [1, 4],
				hospitality: [5, 6],
				safety: [7, 7],
				accessibility: [2, 8],
				video: [5, 5],
			},
			finalScore: 3,
			challenges: [
				"The Maldives is exceptionally hard to travel freely, there are many 'gotchas' like ferries needing pre-booking or not running on certain days.",
			],
			dos: [
				"Leave an extra day or two in The Maldives free as weather and unforeseen circumstances can make it impossible to see certain ocean life, e.g the whale sharks and manta rays.",
			],
			donts: [
				"Never trust your host/hotel in The Maldives. Whenever they say 'no problem', you're going to have a big problem. Ensure you make your own plans with receipts or guarantees.",
			],
			advice: {
				travelLength: "Maldives: 1 week / Sri Lanka: 3 weeks",
				currency: "Maldivian Rufiyaa MVR & Sri Lankan Rupee LKR",
				season: "December - March",
				dailyBudget: "Maldives: $150USD / Sri Lanka: $30USD",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/Asia",
				advice: Advisory.Level2,
			},
			highlights: [
				{
					title: "Swimming with Sharks",
					timecode: 189,
				},
				{
					title: "Eating a Fly",
					timecode: 568,
				},
				{
					title: "Firework Whoops",
					timecode: 726,
				},
			],
			music: [
				{
					title: "Sharks - Imagine Dragons",
					link: "https://music.youtube.com/watch?v=jvwDooKFMLk&si=P1RAIQ4WdxL_ydzP",
				},
				{
					title: "I'm With You - Matthew Mole",
					link: "https://music.youtube.com/watch?v=mjX1Ywh0p-E&si=2u4fnZHto1HzVI5Z",
				},
				{
					title: "Good Grief - Bastille",
					link: "https://music.youtube.com/watch?v=LDY4Bf8Zwn8&si=deEik0xGNb1S3WIQ",
				},
			],
		},
	},
	{
		title: "Pakistan",
		year: 2025,
		hostedLink: "pakistan",
		link: "pakistan",
		instagramLinks: [
			"https://www.instagram.com/p/DGM3M_mpdbC/?hl=en&img_index=1",
			"https://www.instagram.com/p/DGV1iWvopgL/?hl=en&img_index=1",
			"https://www.instagram.com/p/DGzkwBRJ0Fh/?hl=en&img_index=1",
			"https://www.instagram.com/p/DG44LWuJOgv/?hl=en&img_index=1",
		],
		restricted: false,
		backupLink:
			"https://drive.google.com/drive/folders/14vEAX2n-dlTqZ59ywDNLbIte6FeClEV4?usp=sharing",
		extras: {
			countries: [{ name: "Pakistan", id: 586 }],
			dots: [
				"67.2208864, 24.8877962",
				"66.5706248, 27.8190197",
				"74.2508448, 31.5775539",
				"73.0410018, 33.6684835",
				"71.3896431, 34.0360457",
				"72.905093, 32.4567144",
			],
			trailer: "pakistantrailer",
			scorecard: {
				beauty: [3],
				affordability: [10],
				food: [5],
				hospitality: [10],
				safety: [3],
				accessibility: [3],
				video: [7],
			},
			finalScore: 5,
			challenges: [
				"Due to security concerns it's common local police forces will try to 'escort' you around. In reality they will nag you to just go back to your hotel so they can play on their phones. It's free but a highly annoying 'service' that you can't opt out of once they start following you",
				"Getting cash is hard, the only bank that reliably worked for me was Standard Charter",
				"Islamabad airport has no SIM services and a virtually non existent ATM, so bring cash if arriving here",
			],
			dos: [
				"Accept people offering you food and services, if you engage them long enough you'll usually find a way to repay them, it's okay to say yes",
				"Make sure to visit in the warmer months, Skardu and Gilget close in the winter and they're arguably the best places to be as a tourist",
			],
			donts: [
				"Cross into Afghanistan at the Torkham border. it frequently closes without notice and is hell to navigate, taking hours",
			],
			advice: {
				travelLength: "2 - 6 weeks",
				currency: "Pakistani Rupee Rs",
				season: "May - October",
				dailyBudget: "$10 USD",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/pakistan",
				advice: Advisory.Level3,
			},
			highlights: [
				{
					title: "Car Crash",
					timecode: 433,
				},
				{
					title: "Wagah Border Ceremony",
					timecode: 889,
				},
			],
			music: [
				{
					title: "Growing Pains - Layup",
					link: "https://music.youtube.com/watch?v=VTLGsOvWrrM&si=nWpTSrvTMPPTpPsI",
				},
				{
					title: "Weight Of Living, Pt. 1 - Bastille",
					link: "https://music.youtube.com/watch?v=kU8UxfpQvO0&si=XIBNbOi_bNIKl1q-",
				},
				{
					title: "An End Once And For All - ME3",
					link: "https://music.youtube.com/watch?v=fcuzMLMZNYc&si=cQ9qBDByK4O9BEqA",
				},
				{
					title: "Fireflies - Owl City",
					link: "https://music.youtube.com/watch?v=KWLGyeg74es&si=y4XWZb9AEodHQGxB",
				},
				{
					title: "Fire and the Flood - Vance Joy",
					link: "https://music.youtube.com/watch?v=IPfQpRV4KIk&si=hK5CidFvOKps58uX",
				},
				{
					title: "Northern Attitude - Noah Kahan & Hozier",
					link: "https://music.youtube.com/watch?v=0dw-rBTQ_P8&si=0djItroTBHIOM75-",
				},
			],
			extraLinks: [
				{
					title: "Car Crash Posted By A Local",
					link: "https://www.facebook.com/share/r/1BeUrNrML8/",
				},
				{
					title: "Calebs Short - Crossing the Wagga Border",
					link: "https://www.youtube.com/shorts/x7EUNTHItsY",
				},
				{
					title: "Calebs Short - Rohtas Fort",
					link: "https://www.youtube.com/shorts/8GL_pRbgnsg",
				},
				{
					title: "Calebs Short - Islamabad",
					link: "https://www.youtube.com/shorts/8GL_pRbgnsg",
				},
			],

			tags: ["Caleb Eli Price"],
		},
	},
	{
		title: "Afghanistan",
		year: 2025,
		hostedLink: "afghanistan",
		link: "afghanistan",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DHBuxixB_pJ/?hl=en&img_index=1",
			"https://www.instagram.com/p/DHQBf6uprQO/?hl=en&img_index=1",
			"https://www.instagram.com/p/DHVYFMXpOR1/?hl=en&img_index=1",
			"https://www.instagram.com/p/DHf5eCJJYSs/?hl=en&img_index=1",
		],
		backupLink:
			"https://drive.google.com/drive/folders/13u7UC_NTr1cXDKtclfhxyl-nokepTDjW?usp=sharing",
		extras: {
			subtitles: ["English", "French"],
			countries: [{ name: "Afghanistan", id: 4 }],
			dots: [
				"69.1858998, 34.548765",
				"70.5883976, 34.4212286",
				"67.057449, 36.7530182",
				"68.4434312, 35.8989346",
				"65.6918155, 31.5789283",
				"62.1715859, 34.3499527",
				"68.8966799, 36.7309928",
			],
			trailer: "afghanistantrailer",
			scorecard: {
				beauty: [4],
				affordability: [8],
				food: [2],
				hospitality: [9],
				safety: [5],
				accessibility: [4],
				video: [7],
			},
			finalScore: 6,
			challenges: [
				"The Visa for Afghanistan is a huge headache with ever changes requirements. The easiest way currently is at the Peshawar consulate or on arrival at the Tajik border.",
				"It's illegal for foreigners to take a bus or enter a locals home, the loophole is to hitchike where you can still get close with locals and also where you need to be.",
				"Due to sanctions you cannot use any ATM. Bring crisp USD with you, it can be exchanged in almost every town centre easily.",
			],
			dos: [
				"Wear local clothing. You can easily buy what you need on arrival in Kabul.",
				"If you're a woman, cover your hair at all times.",
			],
			donts: [
				"Bring a drone, they are extremely illegal to even have on you.",
				"If you're a man, take photos of or approach women, especially in the conservative centres like Mazar-i-Sharif and Kandahar. If they approach you it's fine.",
			],
			advice: {
				travelLength: "2 - 3 weeks",
				currency: "Afghan Afghani AFN",
				season: "March - November",
				dailyBudget: "$20 USD",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/afghanistan",
				advice: Advisory.Level4,
			},
			highlights: [
				{
					title: "Taliban Interview",
					timecode: 282,
				},
				{
					title: "Trying Mascara",
					timecode: 534,
				},
				{
					title: "Failing Ramadan",
					timecode: 729,
				},
			],
			music: [
				{
					title: "Back In Black - AC/DC",
					link: "https://music.youtube.com/watch?v=9vWNauaZAgg&si=PrM-rN2ClGrZyjGH",
				},
				{
					title: "Kiss The Sky - Maren Morris",
					link: "https://music.youtube.com/watch?v=yDeG2SI5R_8&si=YUSja0aFx8vbjGgg",
				},
				{
					title: "Sweet Disaster - DREAMERS",
					link: "https://music.youtube.com/watch?v=2k5W-j9eHcY&si=3r7wRLmAa2WuVtUZ",
				},
				{
					title: "That's So True - Gracie Abrams",
					link: "https://music.youtube.com/watch?v=W_YOJWZIjxo&si=8PtrcNBQiYgZqgVf",
				},
			],
			extraLinks: [
				{
					title: "Paris Hailwood - Afghanistan Beyond the Headlines",
					link: "https://www.instagram.com/reel/DHCCI8-tDIo/?hl=en",
				},
			],
			itineraries: [
				{
					title: "Complete Afghanistan",
					length: "3 weeks",
					description:
						"Complete trip that goes to all major cities and wonders, recommend utilizing internal flight as commutes are often 8-12 hours a-piece",
					mapImage: "afghanhighlights",
					steps: [
						{
							stepTitle: "Kabul",
							days: "Day 1 - 2",
							details: [
								{
									sentence:
										"Fly into Kabul, lightly explore the city while purchasing local clothes & cash",
								},
								{
									sentence:
										"Book your Herat > Kabul (And optional Mazar-i-Sharif > Kabul and/or Herat > Kabul) internal flight(s) at a local agency",
									isRecommendation: true,
								},
							],
						},
						{
							stepTitle: "Bamyan",
							days: "Day 3 - 7",
							details: [
								{
									sentence: "Long commute to Bamyan (6+ hours)",
								},
								{
									sentence:
										"You should be able to get a bus ticket at the Kabul depot in advance",
									isInfo: true,
								},
								{
									sentence:
										"Explore Bamyan Buddhas, screaming city and Band-e-Amir Lake",
									image: "bamyanbuddhas",
								},
							],
						},
						{
							stepTitle: "Mazar-i-Sharif",
							days: "Day 8 - 10",
							details: [
								{
									sentence: "Long commute to Mazar-i-Sharif (9+ hours)",
								},
								{
									sentence: "Explore Mazar and Balkh",
									image: "balkh",
								},
							],
						},
						{
							stepTitle: "Quazni",
							days: "Day 11 - 12",
							details: [
								{
									sentence: "Flight or 12+ hour drive back to Kabul",
								},
								{
									sentence: "Commute to and explore Quazni",
								},
							],
						},
						{
							stepTitle: "Kandahar",
							days: "Day 13 - 14",
							details: [
								{
									sentence:
										"Commute to and explore Kandahar, the seat of power for the Taliban",
								},
							],
						},
						{
							stepTitle: "Herat",
							days: "Day 14 - 16",
							details: [
								{
									sentence: "Commute to and explore Herat",
									image: "herat",
								},
							],
						},
						{
							stepTitle: "Optional: Minaret of Jam",
							days: "Day 17",
							details: [
								{
									sentence:
										"Very long commute to the Minaret of Jam, a famous lone minaret tower in the middle of a hidden oasis",
								},
								{
									sentence:
										"It's located far from any settlements, halfway back to Kabul",
									image: "jam",
								},
							],
						},
						{
							stepTitle: "Kabul",
							days: "Day 17 - 18",
							details: [
								{
									sentence:
										"Final return to Kabul via flight or 20+ hour drive from Minaret",
								},
								{
									sentence: "Spend an additional day in Kabul and fly out",
									image: "kabul",
								},
							],
						},
					],
				},
				{
					title: "Old Hippie Trail",
					length: "7 days",
					description:
						"Pass through Afghanistan on an epic journey covering the must see along the old 1970's hippie trail",
					mapImage: "afghanhippie",
					steps: [
						{
							stepTitle: "Uzbekistan Border",
							days: "Day 1",
							details: [
								{
									sentence: "Cross the Uzbek border",
								},
								{
									sentence:
										"Get your Afghan visa on arrival and for cheaper than anywhere else",
									isInfo: true,
								},
							],
						},
						{
							stepTitle: "Mazar-i-Sharif",
							days: "Day 2",
							details: [
								{
									sentence: "Explore Mazar and Balkh",
									image: "balkh",
								},
							],
						},
						{
							stepTitle: "Bamyan",
							days: "Day 3 - 4",
							details: [
								{ sentence: "Long commute to Bamyan (9+ hours)" },
								{
									sentence:
										"Explore Bamyan Buddhas, screaming city and Band-e-Amir Lake",
									image: "bamyanbuddhas",
								},
							],
						},
						{
							stepTitle: "Kabul",
							days: "Day 5",
							details: [
								{
									sentence: "Explore Kabul city",
									image: "kabul",
								},
							],
						},
						{
							stepTitle: "Jalalabad",
							days: "Day 6",
							details: [
								{
									sentence: "Short commute to and explore Jalalabad",
								},
							],
						},
						{
							stepTitle: "Pakistan Border",
							days: "Day 7",
							details: [
								{
									sentence:
										"Commute via the famous Khyber Pass and cross at the Torkham Border",
								},
								{
									sentence:
										"Arrive extremely early for one of the most congested small and dangerous border crossings of your life",
									isWarning: true,
								},
							],
						},
					],
				},
			],
			tags: ["Paris Hailwood"],
		},
	},
	{
		title: "Myanmar",
		year: 2025,
		hostedLink: "myanmar",
		link: "myanmar",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DIn7QDapHiw/?hl=en&img_index=1",
			"https://www.instagram.com/p/DIx6-MlpXIM/?hl=en&img_index=1",
			"https://www.instagram.com/p/DI2seBsJ4fU/?hl=en&img_index=1",
		],
		backupLink:
			"https://drive.google.com/drive/folders/1jS1RladwBgOPzbq58GO8oHMkTeNdjtUY?usp=sharing",
		extras: {
			countries: [{ name: "Myanmar", id: 104 }],
			dots: [
				"96.1191012, 16.8133795",
				"96.4744041, 17.3611953",
				"96.1175373, 19.7552321",
				"94.8500921, 21.1440045",
				"96.8920398, 21.5114698",
				"96.0319933, 21.9742776",
			],
			trailer: "myanmartrailer",
			scorecard: {
				beauty: [4],
				affordability: [8],
				food: [2],
				hospitality: [6],
				safety: [5],
				accessibility: [2],
				video: [8],
			},
			finalScore: 8,
			challenges: [
				"Getting around is quite painful as only a few select busses will allow a small amount of foreigners aboard, getting tickets last minute is a gamble. Trains completely ban foreigners.",
				"Double the time estimates for getting places.",
			],
			dos: [
				"Bring the most unbelievably crisp $100usd to exchange of your life, even a fold or crease invalidates it here.",
				"Visit during Thingyan, Myanmar's version of Songkran.",
			],
			donts: [
				"Rely on local ATMs, they regularly run out of cash or give a terrible conversion rate.",
			],
			advice: {
				travelLength: "2 - 3 weeks",
				currency: "Myanmar Kyat MMK",
				season: "November - April",
				dailyBudget: "$20 USD",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/myanmar",
				advice: Advisory.Level4,
			},
			highlights: [
				{
					title: "Thingyan Water Festival",
					timecode: 218,
				},
				{
					title: "Kalaw Earthquake",
					timecode: 431,
				},
			],
			itineraries: [
				{
					title: "Junta-Only Highlights",
					length: "14 days",
					description:
						"Simple itinerary focusing on 'easy to access' popular regions of Myanmar far from any frontlines and accessible solo",
					mapImage: "myanmarjuntaonly",
					steps: [
						{
							stepTitle: "Yangon",
							days: "Day 1 - 3",
							details: [
								{
									sentence: "Fly into Yangon, explore the city",
								},
								{
									sentence:
										"Must see: Shwedagon Pagoda & 19th Street for Nightlife",
									image: "yangonpagoda",
								},
							],
						},
						{
							stepTitle: "Commute Day",
							days: "Day 4",
							details: [
								{
									sentence: "Long commute to Kalaw (10+ hours)",
								},
								{
									sentence:
										"You can try to book a bus locally but they often have strict foreigner limits, at worst you can hire a local driver to drive you",
									isInfo: true,
								},
								{
									sentence:
										"Due to checkpoints and damage from the war, double your time estimate for this route",
									isWarning: true,
								},
								{
									sentence:
										"If you'd like to visit Naypidaw, ensure you try to arrive around 12 noon as they have special security checks and curfews in place",
									isRecommendation: true,
								},
							],
						},
						{
							stepTitle: "Kalaw & Inle Lake",
							days: "Day 5 - 8",
							details: [
								{
									sentence: "Checkout Kalaw and surrounding areas",
								},
								{
									sentence:
										"Try a hike and stay in local villages, my recommendation for a local guide:",
									link: "https://www.instagram.com/eversmiletrekking/?hl=en",
								},
							],
						},
						{
							stepTitle: "Bagan",
							days: "Day 9 - 12",
							details: [
								{
									sentence: "Explore Bagan",
									image: "bagan",
								},
							],
						},
						{
							stepTitle: "Mandalay",
							days: "Day 13 - 14",
							details: [
								{
									sentence:
										"Head back to Mandalay and flyout from their international airport",
								},
							],
						},
					],
				},
			],
			music: [
				{
					title: "Wake Me Up - Avicii",
					link: "https://music.youtube.com/watch?v=2NiyrtYegso&si=feOo5YwVkB6tHNXv",
				},
				{
					title: "Hope - Tom Rosenthal",
					link: "https://music.youtube.com/watch?v=hNMbx6bcSp0&si=OTjLJb4WFKNL3GnD",
				},
				{
					title: "Old Town Road - Lil Nas X",
					link: "https://music.youtube.com/watch?v=9YpvNgCSaCU&si=PYNKMk0-wQiY_BTg",
				},
			],
			extraLinks: [
				{
					title: "Caleb Price - Only Tourists in Myanmar",
					link: "https://www.youtube.com/shorts/du1PMeH3At8",
				},
				{
					title: "Caleb Price - Shan State",
					link: "https://www.youtube.com/shorts/ct8C4JyNJZs",
				},
			],
			tags: ["Caleb Eli Price", "Phillip Sgardelis"],
		},
	},

	{
		title: "Mongolia",
		year: 2025,
		hostedLink: "mongolia",
		link: "mongolia",
		restricted: false,
		backupLink:
			"https://drive.google.com/drive/folders/1hNaxeVixcPGEcBaKT2fJZqMnaqm9lwb-?usp=sharing",
		instagramLinks: [
			"https://www.instagram.com/p/DNbKfiah_sX/?hl=en&img_index=1",
			"https://www.instagram.com/p/DNjBVcvzM6-/?hl=en&img_index=1",
		],
		extras: {
			countries: [{ name: "Mongolia", id: 496 }],
			dots: [
				"106.8651249, 47.9122723",
				"108.3067598, 46.4002568",
				"110.0269982, 45.1204193",
				"107.4204577, 45.3251452",
				"106.8810967, 44.6396657",
				"105.059116, 43.7423573",
				"102.8807901, 44.6262084",
				"102.5681994, 43.6902462",
			],
			trailer: "mongoliatrailer",
			scorecard: {
				beauty: [8],
				affordability: [3],
				food: [1],
				hospitality: [4],
				safety: [4],
				accessibility: [2],
				video: [8],
			},
			finalScore: 5,
			challenges: ["Roads and English do not really exist"],
			dos: [
				"Prepare various entertainments for the many long drives, you will spend most of your days driving",
				"Try to be a part of the Naadam festival with its perfect weather and bright outfits",
			],
			donts: [
				"Buy Naadam tickets in advance, they're only required for the stadium and it's not exactly hard to get in without them",
				"Underestimate the wild climate, it'll be scorching hot in the day and freezing at night",
				"Be vegan",
			],
			advice: {
				travelLength: "2 weeks",
				currency: "Mongolian Tugrik MNT",
				season: "June - August",
				dailyBudget: "$100-200usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/mongolia",
				advice: Advisory.Level1,
			},
			music: [
				{
					title: "Minii Mongol Naadam",
					link: "https://music.youtube.com/watch?v=Ai3AgZe7Zno&si=8ozF8yIrXCbX8TFT",
				},
				{
					title: "Chinggis Kahn - Khusugtun",
					link: "https://music.youtube.com/watch?v=tcd59zMIadk&si=1qSvMi0aWWhR7Zlh",
				},
				{
					title: "Lil Boo Thing - Paul Russel",
					link: "https://music.youtube.com/watch?v=ER8z-iLK91Y&si=iNA0qgaEc08zAUpG",
				},
				{
					title: "Shoot to Thrill - AC/DC",
					link: "https://music.youtube.com/watch?v=wLoWd2KyUro&si=_MxRpnc0o_G8UaQO",
				},
				{
					title: "Halo",
					link: "https://music.youtube.com/watch?v=DOZLSho2o-M&si=8jP_Ic8szsfxfQZe",
				},
				{
					title: "MW3 End Credits - Bryan Tyler",
					link: "https://music.youtube.com/watch?v=qeZtmPQZluU&si=mnb2eOP9_0XBInHP",
				},
			],
			extraVideos: [
				{
					title: "Mongolia Video with French Subtitles",
					hostedLink: "frenchmongolia",
				},
			],
			highlights: [
				{
					title: "Climbing a 100m Sand Dune",
					timecode: 597,
				},
				{
					title: "Sandstorm",
					timecode: 761,
				},
				{
					title: "Gobi Desert Breakdown",
					timecode: 1003,
				},
			],
			tags: ["Adam Melander", "Claire Dubouilh Marino"],
		},
	},
	{
		title: "China 2",
		year: 2025,
		hostedLink: "china2",
		link: "china-2",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DOGUooLiXaC/?hl=en&img_index=1",
			"https://www.instagram.com/p/DOVwtzhCZHZ/?hl=en&img_index=1",
		],
		backupLink:
			"https://drive.google.com/drive/folders/1go-otWd7v6xXLtbt0UFKk5_ZtEZRgjEH?usp=sharing",
		extras: {
			deductCountryCount: 1,
			countries: [{ name: "China", id: 156 }],
			dots: [
				"113.2905485, 23.3561718",
				"112.9749835, 28.2433935",
				"111.8231825, 29.0967608",
				"106.3886846, 29.5617272",
				"103.9466258, 30.7529588",
				"114.2782882, 24.5126243",
				"111.5776695, 26.4785655",
				"121.6128266, 31.1365853",
				"119.3106575, 26.109879",
				"110.8238545, 32.6471897",
				"108.8624449, 34.3462492",
				"113.8465298, 35.3746248",
				"116.5474612, 39.9988837",
				"117.3196824, 39.1312435",
				"116.6302866, 40.5912772",
				"114.4050806, 38.0077502",
				"108.2555227, 22.8613633",
				"109.9590398, 25.3137005",
			],
			trailer: "china2trailer",
			scorecard: {
				beauty: [7],
				affordability: [9],
				food: [1],
				hospitality: [2],
				safety: [10],
				accessibility: [6],
				video: [7],
			},
			finalScore: 6,
			challenges: [
				"English is very rare with middle-aged and above, google translate is a bit of a joke so get ready to play charades",
				"The QR codes are no joke, setup the apps like WeChat or AliPay early and enjoy the sometimes streamlined but frustrating experience of doing everything through a broken app",
			],
			dos: [
				"High speed trains are a delightful and fairly affordable way to travel around",
			],
			donts: [
				"Have any non-conventional opinions",
				"Be careful helping anyone as they could be police testing you. Citizens will report 'non patriotic' events like it's 1984",
			],
			advice: {
				travelLength: "2 - 3 Months",
				currency: "Chinese Yuan RMB",
				season: "April - September",
				dailyBudget: "$25usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/china",
				advice: Advisory.Level2,
			},
			music: [
				{
					title: "Kung Fu Fighting - Carl Douglas",
					link: "https://music.youtube.com/watch?v=it3E6vtExSE&si=1A_JUz1C1DxHmhtk",
				},
				{
					title: "Lemon Tree - Fools Garden",
					link: "https://music.youtube.com/watch?v=enPg09IpUjU&si=o71kwzw_1wm-WLDb",
				},
				{
					title: "Year 3000 - Jonas Brothers",
					link: "https://music.youtube.com/watch?v=ASTzu6oKKCk&si=6qlCP3-k6gSYAtEO",
				},
				{
					title: "Rex Incognito - Atharva Mohite",
					link: "https://music.youtube.com/watch?v=58aRka616dE&si=KUBA6RLv4d-fwvRf",
				},
				{
					title: "You, Me & Steve - Garfunkel and Oates",
					link: "https://music.youtube.com/watch?v=7NcKGm3puTs&si=qO-ENaGn2rkvbhwi",
				},
				{
					title: "Red Sun in the Sky - Mao Ze Dong",
					link: "https://music.youtube.com/watch?v=xGxj2iHAtzE&si=6eh3BOSDrYDblpKK",
				},
				{
					title: "黑桃A (合唱版) - 王大毛",
					link: "https://music.youtube.com/watch?v=CPmNL9w6NL0&si=YIkC-m4f3xBrc-eX",
				},
			],
			extraVideos: [
				{
					title: "China 2 Video with French Subtitles",
					hostedLink: "china2french",
				},
				{
					title: "China - My First Country",
					hostedLink: "china",
				},
			],
			extraLinks: [
				{
					title: "China - My First Country",
					link: "https://franklin-v-moon.dev/travel/china",
				},
			],
			highlights: [
				{
					title: "Tianman Square",
					timecode: 197,
				},
				{
					title: "Terracotta Warriors",
					timecode: 939,
				},
				{
					title: "Rock, Paper Scissors",
					timecode: 1259,
				},
			],
			tags: ["Adam Melander", "Claire Dubouilh Marino"],
		},
	},
	{
		title: "Thailand 2",
		year: 2025,
		hostedLink: "thailand2",
		link: "thailand-2",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/CyasF5_rtLn/?hl=en",
			"https://www.instagram.com/p/C6BwrTnJNvM/?hl=en&img_index=1",
			"https://www.instagram.com/p/C7j1aAcvwrb/?hl=en",
			"https://www.instagram.com/p/DC3HcY_J6jo/?hl=en&img_index=1",
			"https://www.instagram.com/franklin.v.moon/p/C_-zbRVhvFA/?hl=en",
			"https://www.instagram.com/franklin.v.moon/p/DLxSKmKpPwn/?hl=en",
		],
		backupLink:
			"https://drive.google.com/drive/folders/11N29YAqMzBw8FpRz4ar-qyZrfLQT4Zz7?usp=sharing",
		extras: {
			deductCountryCount: 1,
			countries: [{ name: "Thailand", id: 764 }],
			dots: [
				"100.385455, 20.2482097",
				"100.4034919, 19.6548095",
				"99.8154878, 19.9060051",
				"99.5990446, 20.2211317",
				"98.9896492, 18.8006848",
				"98.9355384, 19.7337343",
				"99.0401526, 19.1486439",
				"99.0076861, 18.5683108",
				"97.953922, 19.2989955",
				"98.4405924, 19.3584548",
				"99.4553648, 18.2786135",
				"100.7743117, 18.7857036",
				"100.9158147, 19.1803208",
				"100.2446186, 16.8198552",
				"98.5503366, 16.7006215",
				"100.1013383, 15.7140075",
				"100.5629372, 14.3567139",
				"100.5632643, 13.7584772",
				"99.8661852, 13.2589335",
				"100.8921958, 12.9327848",
				"102.7568812, 16.4151519",
				"102.7311464, 17.4184518",
				"101.4876605, 14.349271",
				"104.8799119, 15.2039782",
				"102.2923648, 12.0468882",
				"102.5442525, 11.6186728",
				"102.5044612, 12.2509668",
				"99.9604191, 12.3933394",
				"99.1661033, 10.5040585",
				"99.3437261, 9.1586684",
				"98.3848758, 7.8754111",
				"98.830769, 8.9827747",
				"98.8983888, 8.078178",
				"98.5924308, 8.0171193",
				"98.7608263, 7.7469431",
				"99.0583892, 7.5298124",
				"99.9493048, 8.4454154",
				"100.4562412, 6.9980928",
				"99.6459313, 6.5510677",
				"99.98884, 9.5004273",
				"99.8103193, 10.116114",
				"100.0215688, 9.7527037",
				"99.052126, 14.4076504",
			],
			trailer: "thailand2trailer",
			scorecard: {
				affordability: [8],
				food: [6],
				hospitality: [8],
				safety: [10],
				accessibility: [10],
				video: [9],
				beauty: [8],
			},
			finalScore: 8,
			challenges: [
				"Police are something different, not a worry if you have cash in your pocket but just hope you don't need their help",
			],
			dos: [
				"Rent a motorbike, it's surprisingly easy and safe, don't drink and drive",
				"Travel during a festival. Thailand has so many unique, fun and engaging ones to choose.",
				"Come in the shoulder seasons, yes it will rain but usually not for long and you get all the discounts and no queues",
			],
			donts: [
				"Just stick to Chiang Mai or Phuket, there a so many satellite towns and islands that do it better without the crowds",
			],
			advice: {
				travelLength: "1 Month",
				currency: "Thai Baht THB",
				season: "Jan - July",
				dailyBudget: "$30usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/asia/thailand",
				advice: Advisory.Level2,
			},
			music: [
				{
					title: "เมร่อน - จ๊ะ นงผณี x GUNNER",
					link: "https://music.youtube.com/watch?v=WaDqXCwLf2Y&si=rWhWKaHsXb_oSgVR",
				},
				{
					title: "All Star - Smash Mouth",
					link: "https://music.youtube.com/watch?v=8ay_BkRuv-o&si=8D2BHLv3xdP4xoF-",
				},
				{
					title: "I See The Light - Mandy Moore",
					link: "https://music.youtube.com/watch?v=h9SAUq5-V7o&si=BcLAUzG1UEfXufmO",
				},
				{
					title: "Colonel Bogey March - John Williams",
					link: "https://music.youtube.com/watch?v=Mx96NLBAahk&si=iCdEcqsS5PPU8Z_t",
				},
				{
					title: "Postcards - Jeremy Loops",
					link: "https://music.youtube.com/watch?v=rv8qPReqd9w&si=TU1byjb61TLtfmpu",
				},
				{
					title: "Let Me Hit It - Sporty-O",
					link: "https://music.youtube.com/watch?v=AfLLzxYROF4&si=3C26vyxX_8SIixJD",
				},
				{
					title: "Rubberband Man - The Spinners",
					link: "https://music.youtube.com/watch?v=OMb7-upU3Fc&si=XShDCg7mW2qv6Ecw",
				},
				{
					title: "Wonderwall - Oasis",
					link: "https://music.youtube.com/watch?v=rj5wZqReXQE&si=wKjLBMcsxg-HfYni",
				},
				{
					title: "Stuck At The Bottom - Hogni",
					link: "https://music.youtube.com/watch?v=G5uqe_tvNfY&si=6fc16Gegkl9j8cOF",
				},
				{
					title: "Bad Boy - Bbno$",
					link: "https://music.youtube.com/watch?v=euYS4ldiMjc&si=N-mXrr4K_M3D9iTu",
				},
				{
					title: "New Divide - Linkin Park",
					link: "https://music.youtube.com/watch?v=8ZBnwBVjwOk&si=fJmajmOnwcO6vkPi",
				},
			],
			extraVideos: [
				{
					title: "Thailand 1 - First Trip Post-Covid",
					hostedLink: "thailand",
				},
			],
			extraLinks: [
				{
					title: "Lantern Festival Tickets, Chiang Mai",
					link: "https://yipenglanternfestival.in.th/",
				},
				{
					title: "Diving School, Koh Tao",
					link: "https://www.crystaldive.com/",
				},
				{
					title: "Cheap Authentic Muay Thai School, Koh Lanta",
					link: "https://maps.app.goo.gl/semuocAEDmdoB29j9",
				},
				{
					title: "Cheap & Small-Group Ha Giang Loop Tour, Vietnam",
					link: "https://sunflowerhagiang.com/tour",
				},
			],
			highlights: [
				{
					title: "Songkran Water Festival",
					timecode: 436,
				},
				{
					title: "Lantern Festival",
					timecode: 586,
				},

				{
					title: "Full Moon Party",
					timecode: 1052,
				},
				{
					title: "Joining a Band",
					timecode: 1235,
				},
				{
					title: "Advanced Diving",
					timecode: 1393,
				},
				{
					title: "Muay Thai Beatdown",
					timecode: 1774,
				},
				{
					title: "Bonus: Ha Giang Loop",
					timecode: 1827,
				},
				
			],
			tags: ["Phillip Sgardelis", "Claire Dubouilh Marino"],
		},
	},
	{
		title: "Chile",
		year: 2025,
		hostedLink: "chile",
		link: "chile",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DRFaEMhCVpj/?hl=en&img_index=1",
		],
		backupLink: "https://drive.google.com/drive/folders/1NyjeA9I-S61_Mpt0JSw9Demi2dL5Mvtu?usp=sharing",
		extras: {
			subtitles: ["English", "Spanish"],
			countries: [{ name: "Chile", id: 152 }],
			dots: [
				"-70.7926275, -33.4415879",
				"-71.8372386, -33.0348252",
				"-73.0084287, -41.4582886",
				"-72.4973768, -41.2238449",
				"-71.9741907, -39.2289437",
				"-73.6522848, -43.0890239",
				"-73.7497764, -42.4724603",
				"-72.5284524, -51.682593",
				"-71.0132673, -53.1214718",
				"-73.4622613, -49.6306939",
				"-72.0498837, -47.3134714",
				"-72.4841821, -40.7203193",
				"-71.890933, -40.5982444",
			],
			trailer: "chiletrailer",
			scorecard: {
				affordability: [2],
				food: [2],
				hospitality: [2],
				safety: [3],
				accessibility: [4],
				video: [3],
				beauty: [10]
			},
			finalScore: 3,
			challenges: [ "It's very costly and the food is terrible, making cooking your only option even if you;re not on a budget", 
				"It can be quite challenging to meet other backpackers in Patagonia, due to the aforementioned costs and distances betwen locations"
			 ],
			dos: [ "Hike" ],
			donts: [ "Hold your phone in your hand in Santiago", ],
			advice: {
				travelLength: "1 - 2 Weeks",
				currency: "Chilean Peso CLP",
				season: "Nov - March",
				dailyBudget: "200usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/americas/chile",
				advice: Advisory.Level2,
			},
			music: [
				{
					title: "DESPECHÁ - ROSALÍA",
					link: "https://music.youtube.com/watch?v=dN3y8kVNplA&si=QmTp4Z86XCj-YL7E",
				},
				{
					title: "Dreams - Phil Beaudreau",
					link: "https://music.youtube.com/watch?v=TO38nXZKXFs&si=wX-l1UGDA5rUlk0U",
				},
				{
					title: "Dame Un Break - Rawayana",
					link: "https://music.youtube.com/watch?v=Ul2sbfWeXos&si=I43JsXeOBm6gZ0F9",
				},
				{
					title: "The Force Theme x Main Theme - Samuel Kim",
					link: "https://music.youtube.com/watch?v=GWxa_oJSaEI&si=u5j6vRWmxla2zsBW",
				},
			],
			highlights: [
				{
					title: "Summiting Villarica Volcano",
					timecode: 160,
				},
				{
					title: "Hiking Torres del Paine",
					timecode: 492,
				},
			],
		},
	},
		{
		title: "Uruguay, Argentina & Paraguay",
		year: 2025,
		hostedLink: "uruguayargentinaparaguay",
		link: "uruguay-argentina-paraguay",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DR99x3CCWJ_/?hl=en&img_index=1",
			"https://www.instagram.com/p/DSL-zrbFQ6u/?hl=en&img_index=1"
		],
		backupLink: "https://drive.google.com/drive/folders/1jZN1uMllh6OUNtzwmq5kcbXzmyJJejrM?usp=sharing",
		extras: {
			subtitles: ["English", "Spanish"],
			countries: [
				{ name: "Uruguay", id: 858 },
				{ name: "Argentina", id: 32 },
				{ name: "Paraguay", id: 600 },
			],
			dots: [
				"-58.5708883, -34.6543252",
				"-54.416019, -25.6976938",
				"-54.8579697, -26.2634153",
				"-55.8812237, -27.3350536",
				"-56.2181184, -34.8472019",
				"-58.0312137, -34.1772808",
				"-58.3118118, -32.4396766",
				"-57.5776885, -25.3342285",
				"-65.4532777, -24.8279836",
				"-66.239695, -25.530948",
				"-67.1392379, -24.7928622",
				"-66.3069505, -24.0887382",
				"-65.4410354, -23.0407588",
				"-66.533938, -22.9401495",
				"-65.6832377, -22.1157132",
			],
			trailer: "uruguayargentinaparaguaytrailer",
			scorecard: {
				affordability: [2, 5, 9],
				food: [2, 5, 3],
				hospitality: [2, 4, 6 ],
				safety: [7, 7, 7],
				accessibility: [2, 7, 8],
				video: [3, 5, 2],
				beauty: [4, 7, 4]
			},
			finalScore: 5,
			challenges: [ "All three of these countries are more 'do it slow and immerse in the culture', which isn't easy if you want to see and do a lot in a day", 
				"Getting in and around these places is especially a hassle, hostels are often booked up even off-season and there isn;t a whole lot of infrastructure to make use of"
			 ],
			dos: [ "Try the steak and get yourself some leather kit", "Try and experiment with different styles of 'Mate', the local drink" ],
			donts: [ "Travel too fast or too slow, Expect days here you do absolutely nothing", ],
			advice: {
				travelLength: "3-5 days each for Uruguay & Paraguay, 1 - 2 weeks for Argentina",
				currency: "Uruguayan Peso UYU, Argentine Peso ARS, Paraguayan Guaraní PYG",
				season: "Oct - November",
				dailyBudget: "$100usd per day Argentina/Uruguay, $25usd per day Paraguay",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/americas/argentina",
				advice: Advisory.Level1,
			},
			music: [
				{
					title: "Boskie Buenos - Maanam",
					link: "https://music.youtube.com/watch?v=Z2dcY56PQmE&si=Rh02dumokIXO50GF",
				},
				{
					title: "Driving To Nowhere - Nathan Evans",
					link: "https://music.youtube.com/watch?v=KRIebx-_ryg&si=Kjd13wWwoQ_GxtTG",
				},
				{
					title: "Porfa no te vayas - Beret & Morat",
					link: "https://music.youtube.com/watch?v=_EOuntUHw6M&si=T54UDBactE0SvjJP",
				},
				
			],
			highlights: [
				{
					title: "Making Mate",
					timecode: 121,
				},
				{
					title: "Jesuit Ruins",
					timecode: 331,
				},
				{
					title: "Iguazu Falls",
					timecode: 410,
				},
			],
		},
	},
	
{
		title: "Bolivia",
		year: 2025,
		hostedLink: "bolivia",
		link: "bolivia",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DSh0b1AFQI2/?hl=en&img_index=1",
			"https://www.instagram.com/p/DS1Mzw0lez7/?hl=en&img_index=1",
			"https://www.instagram.com/p/DTQFxntFYxr/?hl=en&img_index=1"
		],
		backupLink: "https://drive.google.com/drive/folders/1LuecLyWrw9CoojduClP297H2i_gfXtX3?usp=sharing",
		extras: {
			subtitles: ["English", "Spanish"],
			countries: [{ name: "Bolivia", id: 68 }],
			dots: [
				"-65.7241067, -21.426286",
				"-66.8400006, -20.4423741",
				"-67.6671668, -21.0189302",
				"-67.6047391, -21.8252646",
				"-66.6449143, -21.7890394",
				"-67.6437564, -20.2228574",
				"-65.796888, -19.600658",
				"-65.2584497, -19.0188681",
				"-66.1449292, -17.3825353",
				"-67.9559847, -17.3024867",
				"-68.1744815, -16.443732",
				"-68.9392199, -16.5784022",
				"-67.5776518, -15.0300745",
			],
			trailer: "boliviatrailer",
			scorecard: {
				affordability: [8],
				food: [3],
				hospitality: [5],
				safety: [8],
				accessibility: [5],
				video: [10],
				beauty: [9]
			},
			finalScore: 8,
			challenges: [ "The altitude can be a challenge, especially in places like La Paz and the Uyuni Salt Flats", 
				"The roads can be rough and travel times longer than expected, so plan accordingly"
			 ],
			dos: [ "Study spanish at one of the many language schools" ],
			advice: {
				travelLength: "2 weeks",
				currency: "Bolivian Boliviano BOB",
				season: "May - October",
				dailyBudget: "$15usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/americas/bolivia",
				advice: Advisory.Level2,
			},
			music: [
				{
					title: "BAILE INoLVIDABLE - Bad Bunny",
					link: "https://music.youtube.com/watch?v=JseJETvMtHY&si=kXePOmlJlz6OMZCi",
				},
				{
					title: "Revenge - A Minecraft Parody of Usher's DJ Got Us Fallin' In Love - CaptainSparklez",
					link: "",
				},
				{
					title: "Feliz Navidad - José Feliciano",
					link: "https://music.youtube.com/watch?v=jj-oTtHTwVY&si=NqwUOxl5m3mqyYqN",
				},
				{
					title: "Boom Clap - Charli xcx",
					link: "https://music.youtube.com/watch?v=Jzcbkbb-AUM&si=hUVb2Be_pEzk3YRU",
				},
				
			],
			highlights: [
				{
					title: "Mining with Dynamite",
					timecode: 290,
				},
				{
					title: "Ayahuasca",
					timecode: 315,
				},
				{
					title: "Lolita Wrestling",
					timecode: 616,
				},
				{
					title: "Death Road",
					timecode: 638,
				},
				
			],
		},
	},
{
		title: "Peru",
		year: 2025,
		hostedLink: "peru",
		link: "peru",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DTsNIPaFWED/?hl=en&img_index=1",
			"https://www.instagram.com/p/DURkdvviT3-/?hl=en&img_index=1",
		],
		backupLink: "https://drive.google.com/drive/folders/1cs_L_9qx12OdXwvqXnjy1ER_J2rSPcNp?usp=drive_link",
		extras: {
			subtitles: ["English"],
			countries: [{ name: "Peru", id: 604 }],
			dots: [
				"-69.9991445, -15.7695501",
				"-71.504602, -16.4548528",
				"-72.0314786, -13.4947194",
				"-76.3169837, -13.7988465",
				"-75.0153347, -14.7995252",
				"-73.3847332, -14.970621",
				"-75.0486672, -12.7569078",
				"-77.1172017, -12.04709",
				"-77.4902405, -9.5331465",
				"-73.2279108, -12.0673616",
				"-80.6440506, -5.1739353",
				"-81.2975281, -4.4600072",
			],
			trailer: "perutrailer",
			scorecard: {
				affordability: [6],
				food: [7],
				hospitality: [4],
				safety: [7],
				accessibility: [8],
				video: [3],
				beauty: [7]
			},
			finalScore: 5,
			challenges: [ "Altitude sickness can be a concern in high-altitude areas like Cusco and Puno",
			 ],
			advice: {
				travelLength: "2 weeks",
				currency: "Peruvian Sol PEN",
				season: "May - September",
				dailyBudget: "$30-50usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/americas/peru",
				advice: Advisory.Level2,
			},
			music: [
				{
					title: "Emperor's New Groove - A Perfect World",
					link: "https://music.youtube.com/watch?v=Y3rJtFCljmo&si=5adWJ0hV1Wv3bUfR",
				},
				{
					title: "Freed From Desire - Phil Jay, Molella, & Gala",
					link: "https://music.youtube.com/watch?v=p3l7fgvrEKM&si=gvAkVh8g-BRYDf4v",
				},
				{
					title: "Wonders Of The New World (From The Road To El Dorado Soundtrack)",
					link: "https://music.youtube.com/watch?v=U40XAI95MZo&si=zN1pCLJ0NQTWc7if",
				},
				
			],
			highlights: [
				{
					title: "Nazca Lines",
					timecode: 65,
				},
				{
					title: "Machu Picchu",
					timecode: 427,
				},
				
			],
		},
	},
	{
		title: "Ecuador",
		year: 2026,
		hostedLink: "ecuador",
		link: "ecuador",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DVKPrlXiHXz/?hl=en&img_index=1"
		],
		backupLink: "https://drive.google.com/drive/folders/1_z42IUV-lTD6v_mkrG_27rm2WAFBDs9L?usp=drive_link",
		extras: {
			subtitles: ["English", "Spanish", "French"],
			countries: [{ name: "Ecuador", id: 218 }],
			dots: [
				"-79.8878995, -2.1481934",
				"-79.9763739, -3.2639196",
				"-80.7231913, -0.9377106",
				"-80.7533317, -1.8268837",
				"-79.0179967, -2.895195",
				"-79.0061665, -1.5862914",
				"-79.3175821, -1.4155738",
				"-78.5087927, -0.22189",
				"-78.6379909, -0.9351772",
				"-78.6227788, -1.6663194",
				"-78.1297505, 0.3687725",
				"-77.7202189, 0.8259905",
				"-89.5708599, -0.8664495",
				"-90.9645154, -0.9309608",
			],
			trailer: "ecuadortrailer",
			scorecard: {
				affordability: [5],
				food: [5],
				hospitality: [7],
				safety: [4],
				accessibility: [5],
				video: [8],
				beauty: [5]
			},
			finalScore: 6,
			challenges: [ "Theft on busses and in cities is a concern, so always be vigilant with your belongings",
			 ],
			 dos: ["Ceviche is a must-try, and the local markets are great for fresh produce and souvenirs", "Carnaval is a unique cultural experience, especially in the city of Guaranda"],
			advice: {
				travelLength: "2-3 weeks",
				currency: "United States Dollar USD",
				season: "June - September",
				dailyBudget: "$20-40usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/americas/ecuador",
				advice: Advisory.Level2,
			},
			music: [
				{
					title: "In The Water - Pete McCredie",
					link: "https://music.youtube.com/watch?v=hRNOtV-2tfg&si=uzKM6W17HIHRoLEx",
				},
				{
					title: "Schmackofatz - 2homiedawgs",
					link: "https://music.youtube.com/watch?v=mTJfm7QHu1o&si=TW1b0aWJPeaCDH3E",
				},
				{
					title: "How Far We've Come - Matchbox Twenty",
					link: "https://music.youtube.com/watch?v=4jh5NlZooKk&si=TkT2wBSnLdH28j93",
				},
				{
					title: "Las +593 - Machaka",
					link: "https://music.youtube.com/watch?v=a7khClhyExU&si=LHP0jvd5cYWT8GFu",
				},
				
			],
			highlights: [
				{
					title: "Galapagos Diving",
					timecode: 90,
				},
			],
		},
	},
	{
		title: "Venezuela",
		year: 2026,
		hostedLink: "venezuela",
		link: "venezuela",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DX5oWM_FQef/?hl=en&img_index=1"
		],
		backupLink: "https://drive.google.com/drive/folders/1jA-PqwyqePkKYA2aF7AEGurzXw-k2Pky?usp=drive_link",
		extras: {
			subtitles: ["English", "Spanish",],
			countries: [{ name: "Venezuela", id: 862 }],
			dots: [
				"-64.6586889, 10.2042943",
				"-67.0263855, 10.5432628",
				"-62.8567549, 6.2428392",
				"-62.7242543, 6.563025",
				"-63.8876007, 10.970989",
				"-64.2615945, 11.0087319",
				"-64.1824042, 10.4518663",
				"-66.8864603, 10.4973606",
				"-67.5839732, 10.2279551",
				"-68.010848, 10.152661",
				"-68.0643986, 10.4702802",
				"-67.570203, 10.5199261",
				"-71.5236198, 10.6539837",
				"-69.6661806, 11.4268793",
				"-68.3618758, 10.8976098",
				"-72.2122705, 7.7918476",
				"-71.201605, 8.6164302",
			],
			trailer: "venezuelatrailer",
			scorecard: {
				affordability: [5],
				food: [6],
				hospitality: [10],
				safety: [8],
				accessibility: [4],
				video: [10],
				beauty: [8]
			},
			finalScore: 9,
			challenges: [ "Police and military are very present, and can be intimidating, they will lie, cheat and steal far more than any criminal",
			 ],
			 dos: ["Approach locals, say yes to offers and be open to new experiences", "Have a flexible schedule, things can change quickly and you need to be able to adapt", "Use Whatsapp and Airbnb to book most hotels and experiences"],
			 donts: ["Forget to bring plenty of crisp USD, its near impossible to withdraw cash or use cards, and the local currency is worthless"],
			advice: {
				travelLength: "4-6 weeks",
				currency: "United States Dollar USD & Venezuelan Bolívar VES",
				season: "May - September",
				dailyBudget: "$50-80usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/americas/venezuela",
				advice: Advisory.Level4,
			},
			music: [
				{
					title: "Veneka - Rawayana & Akapellah",
					link: "https://music.youtube.com/watch?v=Roi4GRReQ7Q&si=AWciM56Ihlr7deUh",
				},
				{
					title: "Punkrocker (As featured in Superman) (feat. Iggy Pop) - Teddybears",
					link: "https://music.youtube.com/watch?v=s_s-sXX4Kt4&si=KKfUnd7XDz2Ot5ml",
				},
				{
					title: "Plead The Fifth - Cooper Alan",
					link: "https://music.youtube.com/watch?v=69B2QoEAQxA&si=Hkm2fxMYJjoE7bdX",
				},
				{
					title: "Memories Can Weigh You Down - Michael Giacchino",
					link: "https://music.youtube.com/watch?v=RM--9ENP9wA&si=UZn54akeRUQar6TY",
				},
				{
					title: "The Spirit Of Adventure - Michael Giacchino",
					link: "https://music.youtube.com/watch?v=hN5DKM72O_s&si=FCvXzlt_AX8Yz1Ma",
				},
				
			],
			highlights: [
				{
					title: "Maduro's Kidnapping",
					timecode: 78,
				},
				{
					title: "Purple Hearts Festival",
					timecode: 156,
				},
				{
					title: "Caracas Clubbing",
					timecode: 187,
				},
				{
					title: "German Colony",
					timecode: 276,
				},
				{
					title: "Margarita Island",
					timecode: 516,
				},
				{
					title: "Angel Falls",
					timecode: 690,
				},
			],
			tags: ["John Meredith"]
		},
	},
	{
		title: "Panama & Colombia",
		year: 2026,
		hostedLink: "panamaandcolombia",
		link: "panama-and-colombia",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DaIUaiYCYwN/?hl=en&img_index=1",
			"https://www.instagram.com/p/DZLnoRTifrT/?hl=en&img_index=1",
			"https://www.instagram.com/p/DXBkhz0Dv6e/?hl=en&img_index=1",
			
		],
		backupLink: "https://drive.google.com/drive/folders/1is17v_EFKUVtGZWz2qxVhqry6djBXS3g?usp=drive_link",
		extras: {
			subtitles: ["English", "Spanish",],
			countries: [
				{ name: "Panama", id: 591 },
				{ name: "Colombia", id: 170 },
			],
			dots: [
				"-76.5859806, 3.3800473",
				"-77.1733214, 3.9129105",
				"-76.0420998, 3.6847343",
				"-74.0800135, 4.6308882",
				"-75.631334, 6.265303",
				"-75.227042, 6.208397",
				"-75.831907, 6.6587203",
				"-75.6992381, 5.8223094",
				"-73.1269376, 7.1370381",
				"-73.1652609, 6.7509447",
				"-72.5674826, 7.9278331",
				"-75.5690134, 10.4500631",
				"-74.8188969, 11.0301558",
				"-74.2236583, 11.2524063",
				"-73.9873945, 11.3162765",
				"-73.9391114, 10.990674",
				"-79.8987802, 9.3873579",
				"-79.6003214, 9.016982",
				"-78.9522394, 9.5303526",
				"-80.3674977, 8.5991514",
				"-80.211914, 7.7576568",
				"-82.3063952, 9.3782411",
				"-82.5786777, 8.7318763",
				"-81.5942716, 8.1984251",
			],
			trailer: "panamaandcolombiatrailer",
			scorecard: {
				affordability: [3, 5],
				food: [2, 4],
				hospitality: [2, 6],
				safety: [6, 6],
				accessibility: [6, 8],
				video: [6, 7],
				beauty: [5, 5]
			},
			finalScore: 5,
			challenges: [ "Theft and gangs are still very much a thing but just dont make yourself an easy target and you'll be totally fine, theyre often better than the police",
			 ],
			 dos: ["Dance classes in Cali, Salsa Celena is an amazing experience worth atleast a week and a few hours per day", "Paragliding is also atleast woeth doing in Cali or Bucharamanga. It's affordable and worth learning if youve got atleast 5 days"],
			 donts: ["Tayrona is a bit of a touristic wash thats best for people who just want peace and quiet but not much worth experiencing. It's Instagram, sitting with a pina colada or a steady hike"],
			advice: {
				travelLength: "4-6 weeks",
				currency: "United States Dollar USD & Colombian Peso COP",
				season: "May - September",
				dailyBudget: "$30-80usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/americas/colombia",
				advice: Advisory.Level3,
			},
			music: [
				{
					title: "Panama - Van Halen",
					link: "https://music.youtube.com/watch?v=YRFKU6QvBJY&si=6qCcNGgcJhVmbk4R",
				},
				{
					title: "Zoo - Shakira",
					link: "https://music.youtube.com/watch?v=WTRm-Yr5Foo&si=2g6fmcUcFDSyWvup",
				},
				{
					title: "Disparo Al Corazón - Dani J",
					link: "https://music.youtube.com/watch?v=8eF_zzyZ8dc&si=EY2x-D3xc2nDCYes",
				},
				{
					title: "Sexo Con Ropa - Romeo Santos",
					link: "https://music.youtube.com/watch?v=QQPflyEabL4&si=hkMk9OOAFG6IyL8K",
				},
				{
					title: "Niveles - Pinto Picasso",
					link: "https://music.youtube.com/watch?v=jnbccHeVUz0&si=jWijf7vplYzmJvHQ",
				},
				{
					title: "New Suite from Top Gun: Maverick - Ashton Gleckman",
					link: "https://music.youtube.com/watch?v=N9_33wENW7Q&si=xoq_9DSml9uZuXOk",
				}
				
			],
			highlights: [
				{
					title: "Dance School",
					timecode: 516,
				},
				{
					title: "Paraglide School",
					timecode: 660,
				},
			],
			tags: ["Ester Higashi"],
		},
	},
	{
		title: "Andorra & Monaco",
		year: 2026,
		hostedLink: "andorramonaco",
		link: "andorra-and-monaco",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DasyF_8ie4T/?hl=en&img_index=1"
			
		],
		backupLink: "https://drive.google.com/drive/folders/1Navq7J3vwo4pUTwCrQcl4iYMULgIvoqi?usp=drive_link",
		extras: {
			subtitles: ["English", "French",],
			countries: [
				{ name: "Andorra", id: 20 },
				{ name: "Monaco", id: 492 },
			],
			dots: ["1.5218, 42.5063", "7.4246, 43.7384"],
			trailer: "andorramonacotrailer",
			scorecard: {
				affordability: [1, 1],
				food: [7, 5],
				hospitality: [3, 1],
				safety: [10, 10],
				accessibility: [4, 10],
				video: [2, 2],
				beauty: [7, 3]
			},
			finalScore: 3,
			 dos: ["Visit Monaco from Nice, it's a short train ride and you can see the sights in a few hours"],
			 donts: ["Shell out big bucks for the Monaco F1, you can easily just walk around. You're only paying for the seat"],
			advice: {
				travelLength: "2 days Andorra, 1 day Monaco",
				currency: "Euro EUR",
				season: "Year Round",
				dailyBudget: "$100-200usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/europe/france",
				advice: Advisory.Level2,
			},
			music: [
				{
					title: "The Fate of Ophelia - Taylor Swift",
					link: "https://music.youtube.com/watch?v=7nVctvQVz0U&si=pVLqJJyXTMfjHdeY",
				},
				{
					title: "Someone Like Me - ISHAN",
					link: "https://music.youtube.com/watch?v=r16sVSMe8iQ&si=rY361Guphjtln7d6",
				},
				
			],
			highlights: [
				{
					title: "Formula One",
					timecode: 157,
				},
			],
			tags: ["Claire Dubouilh Marino", "Paris Hailwood"],
		},
	},
	{
		title: "Ukraine",
		year: 2026,
		hostedLink: "ukraine",
		link: "ukraine",
		restricted: false,
		instagramLinks: [
			"https://www.instagram.com/p/DbsS5bsiL9F/?hl=en&img_index=1"
			
		],
		backupLink: "https://drive.google.com/drive/folders/1ySClQUjIaTBuF2pCHfW0BbR9kc4qVr6i?usp=sharing",
		extras: {
			subtitles: ["English", "Ukrainian",],
			countries: [{ name: "Ukraine", id: 804 }],
			dots: [
				"30.6967257, 46.481198",
				"30.8236519, 48.0516266",
				"30.457026, 48.2287072",
				"30.1865865, 48.7344457",
				"30.5152184, 50.4640899",
				"24.7230663, 48.9193158",
				"24.5734915, 48.1980727",
				"24.0247917, 49.848441",
			],
			trailer: "ukrainetrailer",
			scorecard: {
				affordability: [9],
				food: [9],
				hospitality: [7],
				safety: [5],
				accessibility: [7],
				video: [8],
				beauty: [5]
			},
			finalScore: 8,
			 dos: ["Drive to the mountains and book a Chan! I woodfired hottub with river dip we couldn't do because we didn't book ahead",
				"Don't miss visiting the missile silo near Pervomaisk. Truely a once in a lifetime experience",
				"Go for a rave at 4pm, itll stopes around 11pm so you'll get to vibe and have a great nights sleep too"
			 ],
			 donts: ["Install the air raid alert app. It goes off near constantly, bypassing your settings and often for alerts on the other side of the country"],
			 challenges: [ "Naturally, border crossing are a nightmare, and the country is still in a state of war, so be prepared for 10+ hour delays",],
			advice: {
				travelLength: "2-3 weeks",
				currency: "Ukrainian Hryvnia UAH",
				season: "May - September",
				dailyBudget: "$30-50usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/europe/ukraine",
				advice: Advisory.Level4,
			},
			music: [
				{
					title: "Полуничка - Дядя Жора & СолоХа",
					link: "https://music.youtube.com/watch?v=9I3hM44VTDs&si=hINmej2hzH7129tH",
				},
				{
					title: "Eastern Europe Don't Have Roads - Uamee",
					link: "https://music.youtube.com/watch?v=jt_y_z65qQU&si=bnEe_WSe5YAQX_JC",
				},
				{
					title: "Teresa & Maria - Alyona alyona & Jerry Heil",
					link: "https://music.youtube.com/watch?v=Xr__T6pX1no&si=z1u_uHyMFDPnaQtD",
				},
				{
					title: "Судно (Борис Рыжий) - Molchat Doma",
					link: "https://music.youtube.com/watch?v=s1ATTIQrmIQ&si=ezuQC8akebNBGwCx",
				},
				
			],
			highlights: [
				{
					title: "Soviet Mud Resort",
					timecode: 40,
				},
				{
					title: "No Middle Aged Men",
					timecode: 217,
				},
				{
					title: "Worlds Deepest Escalator",
					timecode: 339,
				},
				{
					title: "War Effort Fundraising",
					timecode: 407,
				},
				{
					title: "Memorial to the Fallen",
					timecode: 462,
				},
				{
					title: "Drone Interception",
					timecode: 500,
				},
				{
					title: "Launching a Tactical Nuke",
					timecode: 651,
				},
			],
			tags: ["John Meredith", "Caleb Price"],
		},
		
	},
	{
		title: "Malta & Portugal",
		year: 2027,
		hostedLink: "maltaportugal",
		link: "malta-and-portugal",
		restricted: false,
		backupLink: "https://drive.google.com/drive/folders/1tYLkG7POW29TQWklajfqPFYSO9ZbhWH3?usp=sharing",
		extras: {
			subtitles: ["English"],
			countries: [
				{ name: "Malta", id: 470 },
				{ name: "Portugal", id: 620 },
			],
			dots: [
				"14.4, 35.9",
				"-8.5856657, 37.1361192",
				"-9.15, 38.75",
				"-8.6291, 41.1579",
			],
			trailer: "maltaportugaltrailer",
			scorecard: {
				affordability: [7, 7],
				food: [8, 9],
				hospitality: [4, 5],
				safety: [10, 10],
				accessibility: [7, 8],
				video: [3, 3],
				beauty: [3, 6]
			},
			finalScore: 5,
			advice: {
				travelLength: "3 Days Malta / 1 week Portugal",
				currency: "Euro EUR",
				season: "May - September",
				dailyBudget: "$100usd",
			},
			travelAdvisory: {
				link: "https://www.smartraveller.gov.au/destinations/Europe",
				advice: Advisory.Level1,
			},
			music: [
				{
					title: "Friend Like Me - Alladin",
					link: "https://music.youtube.com/watch?v=pF4OH-6NgFY&si=Jcfb_d_H_HlbQaBa&drli=1",
				},
				{
					title: "Come Alive - The Greatest Showman",
					link: "https://music.youtube.com/watch?v=mciFWK3huE8&si=dTuBa7ABdB6vSjOH&drli=1",
				},
				{
					title: "Follow the Yellow Brick Road - The Wizard of Oz",
					link: "https://music.youtube.com/watch?v=hZNCp4L-eWI&si=uvV0_xGcVyVSviPU&drli=1",
				},
				{
					title: "Over the Rainbow - The Wizard of Oz",
					link: "https://music.youtube.com/watch?v=vvdBUhToZ0k&si=eeFPgf232llz1OkO&drli=1",
				},
				
			],
			highlights: [
				{
					title: "El Camino",
					timecode: 310,
				},
			],
			tags: ["Ester Higashi", "Caleb Price"],
		},
	},
];
