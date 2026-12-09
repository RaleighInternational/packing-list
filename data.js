// Raleigh International - Expedition Packing Checklist: CONTENT
// Edit this file to change items. app.js reads from here.
//
// lengths:   every Expedition length button. isNew = shows the NEW tag.
// cycles:    every Cycle button, by year. To release a new year, copy the three rows and change the year.
//            newLengths      = the new 8 and 4 week lengths can be picked for this Cycle
//            previousLengths = the previous 10/7/5/4 week lengths can be picked for this Cycle
// items:     per destination. "lengths" is "all" or a list of length ids ("8", "4-new", "10", "7", "5", "4").
//            "cycle" is "all" or a Cycle number (2 = Cycle 2 only, in every year).
const KIT_DATA = {
  "lengths": [
    {
      "id": "8",
      "label": "8 weeks",
      "isNew": true
    },
    {
      "id": "4-new",
      "label": "4 weeks",
      "isNew": true
    },
    {
      "id": "10",
      "label": "10 weeks",
      "isNew": false
    },
    {
      "id": "7",
      "label": "7 weeks",
      "isNew": false
    },
    {
      "id": "5",
      "label": "5 weeks",
      "isNew": false
    },
    {
      "id": "4",
      "label": "4 weeks",
      "isNew": false
    }
  ],
  "cycles": [
    {
      "id": "2027-1",
      "year": 2027,
      "cycle": 1,
      "newLengths": false,
      "previousLengths": true
    },
    {
      "id": "2027-2",
      "year": 2027,
      "cycle": 2,
      "newLengths": true,
      "previousLengths": false
    },
    {
      "id": "2027-3",
      "year": 2027,
      "cycle": 3,
      "newLengths": true,
      "previousLengths": false
    },
    {
      "id": "2028-1",
      "year": 2028,
      "cycle": 1,
      "newLengths": true,
      "previousLengths": false
    },
    {
      "id": "2028-2",
      "year": 2028,
      "cycle": 2,
      "newLengths": true,
      "previousLengths": false
    },
    {
      "id": "2028-3",
      "year": 2028,
      "cycle": 3,
      "newLengths": true,
      "previousLengths": false
    }
  ],
  "countries": [
    {
      "id": "south-africa",
      "name": "South Africa",
      "hasCycles": true,
      "lengths": [
        "8",
        "4-new",
        "10",
        "7",
        "5",
        "4"
      ],
      "lengthDataConfirmed": true
    },
    {
      "id": "costa-rica",
      "name": "Costa Rica",
      "hasCycles": true,
      "lengths": [
        "8",
        "4-new",
        "10",
        "7",
        "5",
        "4"
      ],
      "lengthDataConfirmed": true
    },
    {
      "id": "borneo",
      "name": "Borneo",
      "hasCycles": true,
      "lengths": [
        "8",
        "4-new",
        "10",
        "7",
        "5",
        "4"
      ],
      "lengthDataConfirmed": false
    },
    {
      "id": "legacies",
      "name": "Legacy Expedition",
      "hasCycles": false,
      "lengths": [
        "Legacy Expedition"
      ],
      "lengthDataConfirmed": true
    }
  ],
  "items": {
    "south-africa": [
      {
        "item": "Rucksack (65–85 litres)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "This is a key bit of equipment, especially during trek when you'll carry 15–25kg of group kit. Look for: top-loading (a side-loading 'travel pack' won't support your back properly), 65–85 litre capacity depending on your body size, an adjustable back length, and comfortable, padded straps. This needs to fit ALL your kit inside it, so it's worth investing in a good one rather than borrowing an old or ill-fitting bag.",
        "lengths": [
          "10",
          "7",
          "5",
          "8",
          "4-new"
        ]
      },
      {
        "item": "Gym bag / holdall / duffel bag",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "This will be what you travel with as your check-in luggage and should hold all your kit. It should be about 65–85 litres.",
        "lengths": [
          "4"
        ]
      },
      {
        "item": "Day bag",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Essential for carrying sunscreen, water bottle etc. to the project site each day, and doubles as your hand luggage on flights. An old school/college bag is fine – no need to buy new.",
        "lengths": "all"
      },
      {
        "item": "Sleeping bag (2-3 seasons)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Choose a synthetic bag (down bags are harder to dry and deteriorate in humid conditions). The comfort rating should suit the destination's temperature range – ask us if unsure. You'll be sleeping in this most nights of the Expedition.",
        "lengths": "all"
      },
      {
        "item": "Sleeping bag liner",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Keeps your sleeping bag clean and is far easier to wash. A cheap DIY option: fold a cotton sheet in half lengthways and stitch the long sides together, or use an old single duvet cover.",
        "lengths": "all"
      },
      {
        "item": "Roll / sleeping mat",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Full-length mats are best – remember you'll be sleeping on this for weeks. Foam mats are cheap (under £5); self-inflating mats are comfier but pricier and can puncture (bring a repair kit if so).",
        "lengths": "all"
      },
      {
        "item": "Dry bags & rucksack liner",
        "quantity": "2–3",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Waterproof bags you pack inside your rucksack to keep kit dry. Bring 2–3 in a mix of sizes – one small (camera/notepad), one larger (sleeping bag/clothes change). A rucksack liner is an alternative and should match your rucksack's capacity.",
        "lengths": [
          "10",
          "7",
          "5",
          "8"
        ]
      },
      {
        "item": "Water containers",
        "quantity": "2–3 (3 litres min)",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Bring a mix of hard bottles and collapsible containers to carry at least 3 litres. Collapsible containers pack down small when empty. You'll always be asked to drink purified water on Expedition (1 puritab = 1 litre).",
        "lengths": "all"
      },
      {
        "item": "Head torch + spare batteries",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Essential as there's rarely electricity on project sites – keeps your hands free. Bring at least one set of spare batteries. LED bulbs use less power, and a red-light setting attracts fewer insects at night. Worth packing a cheap backup hand torch too.",
        "lengths": "all"
      },
      {
        "item": "Mess tin / bowl",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A mess tin or bowl for eating on project and during each phase. It doesn't need to be metal: a lightweight camping bowl or one from home is fine. Mess tins are available from camping shops.",
        "lengths": "all"
      },
      {
        "item": "Mug",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "For hot drinks (tea, coffee etc.). Bring a plastic camping mug – a ceramic mug from home will easily break. A small thermos/flask also works well.",
        "lengths": "all"
      },
      {
        "item": "Cutlery (knife/fork/spoon)",
        "quantity": "1 set",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Bring a knife, fork and spoon – a set from home is fine. Camping 'sporks' can be flimsy and may need replacing.",
        "lengths": "all"
      },
      {
        "item": "Sunglasses",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "It's likely to be bright and sunny – make sure lenses have effective UV protection. A hard case is worth bringing.",
        "lengths": "all"
      },
      {
        "item": "Prescription glasses*",
        "quantity": "1 (plus spare)",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Bring a spare pair if possible, both in hard cases. Contact lenses are not recommended due to the higher risk of infection in a dirtier environment.",
        "lengths": "all",
        "note": "*If applicable"
      },
      {
        "item": "Toiletries & wash stuff",
        "quantity": "1 set",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Hygiene is crucial on Expedition. Bring the essentials, with opportunities to restock certain items (e.g. toothpaste) during changeovers.",
        "lengths": "all"
      },
      {
        "item": "Towel",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Lightweight, compact, quick-drying travel towels are recommended over a normal cotton towel. A sarong is a popular lightweight alternative that doubles as a blanket.",
        "lengths": "all"
      },
      {
        "item": "Watch with an alarm",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "There will be a lot of early mornings, so a watch with an alarm is recommended – a cheap plastic one is fine. Look for one with a light that is water-resistant.",
        "lengths": "all"
      },
      {
        "item": "Photocopies of key documents",
        "quantity": "1 set",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Keep copies of your passport photo page, vaccination dates, bank/card emergency contacts, insurance policy and emergency contact number, and a spare flight e-ticket, separate from the originals in case anything is lost or stolen.",
        "lengths": "all"
      },
      {
        "item": "Water purification tablets",
        "quantity": "20",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Each group is given purification droplets/tablets for large quantities of water, but you need your own small personal supply for emergencies. Cheap chlorine-based puritabs can be bought online.",
        "lengths": [
          "10",
          "7",
          "5",
          "8"
        ],
        "quantityByLength": {
          "5": "10",
          "7": "20",
          "10": "20",
          "8": "20"
        }
      },
      {
        "item": "First aid kit",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "You must bring your own personal first aid kit – buy a pre-made kit and add any missing items, or assemble the items individually and store in a wash bag.",
        "lengths": "all"
      },
      {
        "item": "String / paracord",
        "quantity": "10–15m",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for improvising washing lines and hanging mosquito nets. Paracord is more hard-wearing and reusable than standard string. No more than 15m is needed.",
        "lengths": "all"
      },
      {
        "item": "Sewing kit",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for repairing kit and clothing throughout the Expedition. A cheap non-branded kit is fine.",
        "lengths": "all"
      },
      {
        "item": "Padlock",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for securing kit while travelling and in storage. If transiting through the USA, make sure it's TSA-approved or it may be broken during customs searches.",
        "lengths": "all"
      },
      {
        "item": "Penknife or multi-tool",
        "quantity": "1 (blade under 2 inches)",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Handy for general use – an inexpensive multi-tool with a blade under 2 inches, can opener and scissors is ideal. Must go in hold luggage, not hand luggage.",
        "lengths": "all"
      },
      {
        "item": "Travel holdall / rucksack cover bag",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A lightweight cover bag that protects your rucksack's straps during flights and can be padlocked for extra security. Make sure its capacity is bigger than your rucksack. Can be left at Fieldbase during trek.",
        "lengths": "all"
      },
      {
        "item": "Money",
        "quantity": "See Spending Money Guidance",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Raleigh covers your in-country travel, accommodation and food. Bring some spending money for extras like souvenirs, snacks and toiletries – see the detailed guidance for recommended amounts, which vary by Expedition length.",
        "lengths": "all",
        "quantityByLength": {
          "4": "R900 optional spending money (incl. max R200 cash)",
          "5": "See Spending Money Guidance",
          "7": "R1300 optional spending money (incl. max R200 cash)",
          "10": "R2000 optional spending money (incl. max. R200 cash) + optional Kruger day trip, approx. R2000"
        },
        "link": {
          "label": "Spending Money Guidance",
          "url": "https://raleighinternational.org/wp-content/uploads/2026/12/South-Africa-Spending-Money-Guidance.pdf"
        }
      },
      {
        "item": "Camera",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "As phones aren't allowed on project, a camera is a great way to capture the Expedition. Avoid expensive/bulky items like tablets or laptops as we can't securely store high-value items. Bring spare batteries and enough memory cards, plus a waterproof case.",
        "lengths": "all"
      },
      {
        "item": "Trekking poles",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A matter of personal preference – some Venturers find these help on steep or uneven ground. A sturdy stick picked up locally works just as well.",
        "lengths": [
          "10",
          "7",
          "5",
          "8",
          "4-new"
        ]
      },
      {
        "item": "Playing cards / games",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Great for filling downtime in the evenings and bonding with the team.",
        "lengths": "all"
      },
      {
        "item": "Journal / pen / pencil / paper",
        "quantity": "1 set",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for notes during training and project planning, and for keeping entertained when there's no phone signal. Bring writing paper so you can write home too.",
        "lengths": "all"
      },
      {
        "item": "Spare laces",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful backup in case your boot laces break mid-Expedition. They take up almost no space.",
        "lengths": "all"
      },
      {
        "item": "Inflatable pillow",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A small luxury – a dry bag stuffed with clothes or your fleece works just as well if you'd rather save the space.",
        "lengths": "all"
      },
      {
        "item": "Gaffer / duct tape",
        "quantity": "1 roll",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for repairing almost anything – tents, bags, kit. A non-branded roll saves money.",
        "lengths": "all"
      },
      {
        "item": "Bungee cords",
        "quantity": "2",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Elasticated cords with hooks, useful for securing equipment and rigging shelters. One or two is plenty.",
        "lengths": "all"
      },
      {
        "item": "Reusable handwarmers",
        "quantity": "2",
        "category": "optional",
        "subcategory": "personal",
        "cycle": 2,
        "description": "Reusable handwarmers help on cold nights and mornings during the cooler cycle. Bring reusable ones (rather than single-use) to last the whole cycle and reduce waste.",
        "lengths": "all"
      },
      {
        "item": "Soap",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Basic hygiene essential – try to bring biodegradable or eco-friendly options where possible.",
        "lengths": "all"
      },
      {
        "item": "Shampoo / conditioner",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Shampoo/conditioner bars take up minimal space and are more eco-friendly than bottles – available from stores like LUSH or Holland & Barrett.",
        "lengths": "all"
      },
      {
        "item": "Toothbrush",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Standard hygiene essential for the whole Expedition.",
        "lengths": "all"
      },
      {
        "item": "Toothpaste",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "You can usually restock this during changeovers in town if you run low.",
        "lengths": "all"
      },
      {
        "item": "Deodorant",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Choose unscented or low-fragrance options where possible, as strong scents can attract insects.",
        "lengths": "all"
      },
      {
        "item": "Insect repellent",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Look for a strong DEET concentration – this can be expensive or hard to find in-country, so bring enough for the full Expedition. Bring it whatever the cycle – you'll need it throughout.",
        "lengths": "all"
      },
      {
        "item": "Sunscreen / sunblock (min. SPF30)",
        "quantity": "2 x 200ml",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Minimum SPF30 (or SPF50 in tropical climates) – sunscreen can be pricey to buy locally, so pack enough to last, especially for the trek phase.",
        "lengths": "all",
        "quantityByLength": {
          "4": "1 x 200ml",
          "5": "1 x 200ml",
          "7": "2 x 200ml",
          "10": "2 x 200ml",
          "8": "2 x 200ml",
          "4-new": "2 x 200ml"
        }
      },
      {
        "item": "Eco-friendly laundry wash bar / gel",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "An eco-friendly wash bar or gel lets you hand-wash clothes on project without harming local water sources.",
        "lengths": [
          "10",
          "7",
          "5",
          "8",
          "4-new"
        ]
      },
      {
        "item": "Menstrual products",
        "quantity": "See Menstrual Cycle Recommendations",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "See our Menstrual Cycle Recommendations guide for which products to bring and how to manage them on Expedition.",
        "lengths": "all",
        "link": {
          "label": "Menstrual Cycle Recommendations",
          "url": "https://raleighinternational.org/wp-content/uploads/2026/12/Menstrual-Cycle-Recommendations.pdf"
        }
      },
      {
        "item": "Oral rehydration sachets",
        "quantity": "30",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Sachets like Dioralyte help you rehydrate quickly if you're unwell in the heat or after a stomach bug.",
        "lengths": "all"
      },
      {
        "item": "Pain relief tablets (paracetamol/ibuprofen)",
        "quantity": "2 packets each (max. 32 tablets)",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Standard paracetamol/ibuprofen for headaches, muscle aches and minor pain.",
        "lengths": "all"
      },
      {
        "item": "Blister plasters",
        "quantity": "Min. 10 large",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Specialist plasters that cushion and protect blisters, particularly important during the trek phase when you'll be walking long distances daily.",
        "lengths": "all"
      },
      {
        "item": "Zinc oxide tape (min 5cm wide)",
        "quantity": "1–2 rolls",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Tape used to protect feet from blisters (often applied before trek) and for general strapping/repairs.",
        "lengths": "all"
      },
      {
        "item": "Anti-fungal foot powder",
        "quantity": "20–50ml/g",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Helps keep feet dry to prevent fungal infections like athlete's foot, especially useful in hot, humid conditions.",
        "lengths": "all"
      },
      {
        "item": "Plasters",
        "quantity": "1 packet",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Standard plasters for minor cuts and grazes.",
        "lengths": "all"
      },
      {
        "item": "Antiseptic spray / cream",
        "quantity": "50–100ml or 1 tube",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "For cleaning cuts and grazes to prevent infection before dressing them.",
        "lengths": "all"
      },
      {
        "item": "Hand sanitiser / gel",
        "quantity": "250ml bottle",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Important for hygiene where hand-washing facilities may be limited on project sites.",
        "lengths": "all"
      },
      {
        "item": "Antihistamine tablets",
        "quantity": "1 pack",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "For allergic reactions and insect bites/stings.",
        "lengths": "all"
      },
      {
        "item": "Antihistamine or hydrocortisone 1% cream",
        "quantity": "1 tube",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "A topical cream to relieve itching and irritation from insect bites.",
        "lengths": "all"
      },
      {
        "item": "Prescription medication / EpiPens",
        "quantity": "Enough for Expedition + 2 weeks",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Bring enough for the full Expedition plus extra time in case of travel delays or lost/damaged medication. Let the Expedition Team know in advance if you're taking prescription medication. Speak to your doctor before you travel about taking your specific medication abroad.",
        "lengths": "all"
      },
      {
        "item": "Scissors",
        "quantity": "1",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Small first aid scissors for cutting tape, plasters or clothing in an emergency.",
        "lengths": "all"
      },
      {
        "item": "Tweezers",
        "quantity": "1",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Useful for removing splinters, thorns or ticks.",
        "lengths": "all"
      },
      {
        "item": "Conforming bandage (100mm)",
        "quantity": "2",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "A conforming bandage for securing dressings or supporting minor sprains.",
        "lengths": "all"
      },
      {
        "item": "Vaseline",
        "quantity": "1 small tin (20g)",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Useful for chafing, dry lips and minor skin protection – a small tin is enough.",
        "lengths": "all"
      },
      {
        "item": "Walking boots (broken in)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A key investment alongside your rucksack – make sure boots are comfortable, offer ankle support, and are broken in with several short walks (up to 5 miles) before you arrive. Avoid Timberland/Caterpillar-style work boots as they're not suitable for hiking.",
        "lengths": [
          "10",
          "7",
          "5",
          "8"
        ]
      },
      {
        "item": "Work boots (broken in)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A key investment – make sure boots are comfortable, offer ankle support, and are broken in with several short walks (up to 5 miles) before you arrive.",
        "lengths": [
          "4",
          "4-new"
        ]
      },
      {
        "item": "Sandals (toe and ankle straps)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Must have toe and ankle straps to stay on your feet and dry out easily – used for washing and river crossings. Crocs with a closed toe are a good choice in jungle environments to keep insects off your feet.",
        "lengths": "all"
      },
      {
        "item": "Long-sleeved tops / shirts",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Worn at dusk and dawn to protect against mosquitoes, and during the day for sun protection. Lightweight, quick-dry fabric is ideal. You'll need an extra one during Cycle 2, when it's cooler.",
        "lengths": "all",
        "quantityByCycle": {
          "2": "2"
        }
      },
      {
        "item": "T-shirts",
        "quantity": "3–4",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Must cover the shoulders and dry quickly – old, cheap tops work just as well as expensive brands.",
        "lengths": "all"
      },
      {
        "item": "Fleece / jumper",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Temperatures drop at night and in the mornings, especially at altitude or in the jungle – fleece dries faster than a thick hoody and is also useful for travel days. You'll need an extra one during Cycle 2, when it's cooler.",
        "lengths": "all",
        "quantityByCycle": {
          "2": "2"
        }
      },
      {
        "item": "Warm jacket",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": 2,
        "description": "An extra warm layer needed only for the cooler cycle – pack this in addition to your fleece if travelling during that period.",
        "lengths": "all"
      },
      {
        "item": "Thermal leggings & top",
        "quantity": "1 set",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": 2,
        "description": "A base layer for cold nights and mornings during the cooler cycle – not required for warmer cycles.",
        "lengths": "all"
      },
      {
        "item": "Trousers",
        "quantity": "2",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Bring at least one pair suited to trekking (quick-dry hiking trousers) and a lighter pair for relaxing at Fieldbase. Avoid jeans on project – they're too hot and slow to dry. Zip-off trousers that convert to shorts save packing space.",
        "lengths": "all"
      },
      {
        "item": "Shorts",
        "quantity": "2–3",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Quick-drying cargo shorts are ideal. Make sure you choose a length that you feel comfortable in and that allows you to bend, move around and stay active with ease.",
        "lengths": "all"
      },
      {
        "item": "Socks (walking + normal)",
        "quantity": "3–4 x walking, 4 x normal",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Bring a mix of walking socks (for trek and long days on your feet) and normal cotton socks (cooler, for evenings).",
        "lengths": "all"
      },
      {
        "item": "Underwear",
        "quantity": "4–7",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Bring enough to last the Expedition, plus a spare set to leave at Fieldbase. Dark colours hide dirt better.",
        "lengths": "all"
      },
      {
        "item": "Bras",
        "quantity": "2–3",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Sports bras are generally found to be more comfortable for active days.",
        "lengths": "all"
      },
      {
        "item": "Hat (wide-brimmed)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A wide brim protects your face and neck from sun and rain.",
        "lengths": "all"
      },
      {
        "item": "Lightweight waterproof jacket",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A lightweight waterproof jacket or poncho for wet weather – jackets are more practical, ponchos cover more of your kit but restrict movement.",
        "lengths": "all"
      },
      {
        "item": "Swimming costume / bikini",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Needed for washing in rivers/streams as well as any swimming. Board shorts or a costume with a T-shirt over the top may be more culturally appropriate on projects.",
        "lengths": "all"
      },
      {
        "item": "Buff",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A versatile piece of neck/head wear useful for sun and dust protection.",
        "lengths": "all"
      },
      {
        "item": "Warm hat",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": 2,
        "description": "A warm hat for cold mornings and evenings during the cooler cycle.",
        "lengths": "all"
      },
      {
        "item": "Gloves",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": 2,
        "description": "Warm gloves useful for cold mornings and evenings.",
        "lengths": "all"
      },
      {
        "item": "Other shoes (trainers / flip-flops)",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Comfortable alternatives to boots/sandals for relaxing at Fieldbase, e.g. trainers or flip-flops.",
        "lengths": "all"
      },
      {
        "item": "Set of clothes for Fieldbase / travelling",
        "quantity": "1–2",
        "category": "recommended",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Worth having one clean, presentable outfit for changeovers, community events, and travel days.",
        "lengths": "all"
      },
      {
        "item": "Work / garden gloves",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Hard-wearing gloves for manual work on project sites – available cheaply from hardware stores or supermarkets.",
        "lengths": "all"
      }
    ],
    "costa-rica": [
      {
        "item": "Rucksack (65–85 litres)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "This is a key bit of equipment, especially during trek when you'll carry 15–25kg of group kit. Look for: top-loading (a side-loading 'travel pack' won't support your back properly), 65–85 litre capacity depending on your body size, an adjustable back length, and comfortable, padded straps. This needs to fit ALL your kit inside it, so it's worth investing in a good one rather than borrowing an old or ill-fitting bag.",
        "lengths": "all"
      },
      {
        "item": "Rucksack rain cover",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Check if your rucksack comes with a rain cover included. If not, bring one to help protect your rucksack from rain.",
        "lengths": "all"
      },
      {
        "item": "Day bag",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Essential for carrying sunscreen, water bottle etc. to the project site each day, and doubles as your hand luggage on flights. An old school/college bag is fine – no need to buy new.",
        "lengths": "all"
      },
      {
        "item": "Sleeping bag (2-3 seasons)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Choose a synthetic bag (down bags are harder to dry and deteriorate in humid conditions). The comfort rating should suit the destination's temperature range – ask us if unsure. You'll be sleeping in this most nights of the Expedition.",
        "lengths": "all"
      },
      {
        "item": "Sleeping bag liner (or old single duvet cover)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Keeps your sleeping bag clean and is far easier to wash. A cheap DIY option: fold a cotton sheet in half lengthways and stitch the long sides together, or use an old single duvet cover.",
        "lengths": "all"
      },
      {
        "item": "Roll / sleeping mat",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Full-length mats are best – remember you'll be sleeping on this for weeks. Foam mats are cheap but bulkier; self-inflating mats are smaller, comfier but more expensive and can puncture (bring a repair kit if so).",
        "lengths": "all"
      },
      {
        "item": "Mosquito net",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Reduces the risk of insect-borne illness while sleeping. A box-shaped net is easiest to put up since it attaches at all four corners. It must be pre-treated with permethrin – buy a treatment bottle separately if using an old/untreated net.",
        "lengths": "all"
      },
      {
        "item": "Dry bags & rucksack liner",
        "quantity": "2–3",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Waterproof bags you pack inside your rucksack to keep kit dry. Bring 2–3 in a mix of sizes – one small (camera/notepad), one larger (sleeping bag/clothes change). A rucksack liner is an alternative and should match your rucksack's capacity.",
        "lengths": "all"
      },
      {
        "item": "Water containers",
        "quantity": "2–3 (3 litres min)",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Bring a mix of hard bottles and collapsible containers to carry at least 3 litres. Collapsible containers pack down small when empty. You'll always be asked to drink purified water on Expedition (1 puritab = 1 litre).",
        "lengths": "all"
      },
      {
        "item": "Head torch + spare batteries",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Essential as there's rarely electricity on project sites – keeps your hands free. Bring at least one set of spare batteries. LED bulbs use less power, and a red-light setting attracts fewer insects at night. Worth packing a cheap backup hand torch too.",
        "lengths": "all"
      },
      {
        "item": "Mess tin / plate / bowl",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A mess tin or bowl for eating on project and during each phase. It doesn't need to be metal: a lightweight camping bowl or one from home is fine. Mess tins are available from camping shops.",
        "lengths": "all"
      },
      {
        "item": "Mug",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "For hot drinks (tea, coffee etc.). Bring a plastic camping mug – a ceramic mug from home will easily break. A small thermos/flask also works well.",
        "lengths": "all"
      },
      {
        "item": "Cutlery",
        "quantity": "1 set",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Bring a knife, fork and spoon – a set from home is fine. Camping 'sporks' can be flimsy and may need replacing.",
        "lengths": "all"
      },
      {
        "item": "Sunglasses",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "It's likely to be bright and sunny – make sure lenses have effective UV protection. A hard case is worth bringing.",
        "lengths": "all"
      },
      {
        "item": "Prescription glasses*",
        "quantity": "1 (plus spare)",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Bring your prescription glasses plus a spare pair if possible. We do not recommend contact lenses due to the higher risk of infection.",
        "lengths": "all",
        "note": "*If applicable"
      },
      {
        "item": "Towel",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Lightweight, compact, quick-drying travel towels are recommended over a normal cotton towel. A sarong is a popular lightweight alternative that doubles as a blanket.",
        "lengths": "all"
      },
      {
        "item": "Water purification tablets",
        "quantity": "30 tablets",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Each group is given purification droplets/tablets for large quantities of water, but you need your own small personal supply for emergencies. Cheap chlorine-based puritabs can be bought online.",
        "lengths": "all",
        "quantityByLength": {
          "10": "30 tablets",
          "7": "30 tablets",
          "5": "30 tablets",
          "4": "10 tablets",
          "4-new": "20 tablets",
          "8": "30 tablets"
        }
      },
      {
        "item": "Gaffer / duct tape",
        "quantity": "1 roll",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for repairing almost anything – tents, bags, kit. A non-branded roll saves money.",
        "lengths": "all"
      },
      {
        "item": "Spare laces for walking boots",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful backup in case your boot laces break mid-Expedition. They take up almost no space.",
        "lengths": "all"
      },
      {
        "item": "Money",
        "quantity": "See Spending Money Guidance",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "At a minimum, make sure you have emergency spending money available. You may also wish to bring some money for extras like souvenirs, snacks and toiletries – see the detailed guidance for recommended amounts, which vary by Expedition length.",
        "lengths": "all",
        "link": {
          "label": "Spending Money Guidance",
          "url": "https://raleighinternational.org/wp-content/uploads/2026/12/Costa-Rica-Spending-Money-Guidance.pdf"
        }
      },
      {
        "item": "Photocopies of key documents",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Keep copies of your passport photo page, vaccination dates, bank/card emergency contacts, insurance policy and emergency contact number, and a spare flight e-ticket, separate from the originals in case anything is lost or stolen.",
        "lengths": "all"
      },
      {
        "item": "First aid kit",
        "quantity": "1 (see below for details)",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "You must bring your own personal first aid kit – buy a pre-made kit and add any missing items, or assemble the items individually and store in a wash bag.",
        "lengths": "all"
      },
      {
        "item": "Toiletries",
        "quantity": "1 (see below for details)",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Hygiene is crucial on Expedition. Bring the essentials, with opportunities to restock certain items (e.g. toothpaste) during changeovers.",
        "lengths": "all"
      },
      {
        "item": "Walking boots",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A key investment alongside your rucksack – make sure boots are comfortable, offer ankle support, and are broken in with several short walks (up to 5 miles) before you arrive. Avoid Timberland/Caterpillar-style work boots as they're not suitable for hiking.",
        "lengths": "all"
      },
      {
        "item": "Sandals (no Crocs)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Must have toe and ankle straps to stay on your feet and dry out easily – used for washing and river crossings.",
        "lengths": "all"
      },
      {
        "item": "Long-sleeved tops (quick-drying)",
        "quantity": "2",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Worn at dusk and dawn to protect against mosquitoes, and during the day for sun protection. Lightweight, quick-dry fabric is ideal.",
        "lengths": "all"
      },
      {
        "item": "T-shirts (quick-drying)",
        "quantity": "3–4",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Must cover the shoulders and dry quickly – old, cheap tops work just as well as expensive brands.",
        "lengths": "all"
      },
      {
        "item": "Fleece / jumper (quick-drying)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Temperatures drop at night and in the mornings, especially at altitude or in the jungle – fleece dries faster than a thick hoody and is also useful for travel days.",
        "lengths": "all"
      },
      {
        "item": "Warm jacket",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": 3,
        "description": "An extra warm layer needed only for the cooler cycle – pack this in addition to your fleece if travelling during that period.",
        "lengths": "all"
      },
      {
        "item": "Trousers (quick-drying, zip-off, anti-mosquito material)",
        "quantity": "2",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Bring at least two pairs suited to trekking (quick-dry hiking trousers) that have anti-mosquito material. Avoid jeans on project – they're too hot and slow to dry. Zip-off trousers that convert to shorts save packing space.",
        "lengths": "all"
      },
      {
        "item": "Shorts",
        "quantity": "2",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Must reach the knee for cultural sensitivity on community projects – quick-dry sports shorts with cargo pockets are ideal.",
        "lengths": "all"
      },
      {
        "item": "Socks",
        "quantity": "4 x walking, 4 x normal",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Bring a mix of walking socks (for trek and long days on your feet) and normal cotton socks (cooler, for evenings).",
        "lengths": "all"
      },
      {
        "item": "Underwear",
        "quantity": "6–8",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Bring enough to last the Expedition, plus a spare set to leave at Fieldbase. Dark colours hide dirt better.",
        "lengths": "all"
      },
      {
        "item": "Bras / sports bras",
        "quantity": "2–3",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Bring a couple for use on Phase, plus a spare to leave at Fieldbase. Dark colours hide dirt better, and quick-drying fabric is ideal.",
        "lengths": "all"
      },
      {
        "item": "Lightweight waterproof jacket",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A durable but lightweight waterproof jacket or poncho for warm, wet weather – jackets are more practical, ponchos cover more of your kit but restrict movement.",
        "lengths": "all"
      },
      {
        "item": "Swimming costume",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Needed for washing in rivers/streams as well as any swimming. Board shorts or a costume with a T-shirt over the top may be more culturally appropriate on projects.",
        "lengths": "all"
      },
      {
        "item": "Hat",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Cycle 1: bring a wide-brimmed hat that protects your face and neck from the sun.\nCycles 2 & 3: bring a peaked hat so you can wear it under a hood to protect your face from the rain.",
        "lengths": "all"
      },
      {
        "item": "Work/garden gloves",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Hard-wearing gloves for manual work on project sites – available cheaply from hardware stores or supermarkets.",
        "lengths": "all"
      },
      {
        "item": "Oral rehydration sachets",
        "quantity": "2 x packs of 20",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Sachets like Dioralyte help you rehydrate quickly if you're unwell in the heat or after a stomach bug.",
        "lengths": "all",
        "quantityByLength": {
          "10": "2 x packs of 20",
          "7": "2 x packs of 20",
          "5": "1 x pack of 20",
          "4": "1 x pack of 20",
          "4-new": "1 x pack of 20",
          "8": "2 x packs of 20"
        }
      },
      {
        "item": "Pain relief tablets (paracetamol/ibuprofen)",
        "quantity": "4 packs",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Standard paracetamol/ibuprofen for headaches, muscle aches and minor pain.",
        "lengths": "all",
        "quantityByLength": {
          "10": "4 packs",
          "7": "4 packs",
          "5": "3 packs",
          "4": "2 packs",
          "4-new": "2 packs",
          "8": "4 packs"
        }
      },
      {
        "item": "Plasters",
        "quantity": "1 packet",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Standard plasters for minor cuts and grazes.",
        "lengths": "all"
      },
      {
        "item": "Blister plasters",
        "quantity": "10–20 medium and large plasters",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Specialist plasters that cushion and protect blisters, particularly important during the trek phase when you'll be walking long distances daily.",
        "lengths": "all"
      },
      {
        "item": "Zinc oxide tape",
        "quantity": "2–4 rolls (min. 5cm wide)",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Tape used to protect feet from blisters (often applied before trek) and for general strapping/repairs.",
        "lengths": "all",
        "quantityByLength": {
          "10": "2–4 rolls (min. 5cm wide)",
          "7": "2–4 rolls (min. 5cm wide)",
          "5": "1 roll (min. 5cm wide)",
          "4": "1 roll (min. 5cm wide)",
          "4-new": "1 roll (min. 5cm wide)",
          "8": "3–4 rolls (min. 5cm wide)"
        }
      },
      {
        "item": "Anti-fungal foot powder / talcum powder",
        "quantity": "1–2 pots, 20–50ml/g",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Helps keep feet dry to prevent fungal infections like athlete's foot, especially useful in hot, humid conditions.",
        "lengths": "all",
        "quantityByLength": {
          "10": "1–2 pots, 20–50ml/g",
          "7": "1–2 pots, 20–50ml/g",
          "5": "1 pot, 20–50ml/g",
          "4": "1 pot, 20–50ml/g",
          "4-new": "1 pot, 20–50ml/g",
          "8": "2 pots, 20–50ml/g"
        }
      },
      {
        "item": "Antiseptic spray",
        "quantity": "50–100ml",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "For cleaning cuts and grazes to prevent infection before dressing them.",
        "lengths": "all"
      },
      {
        "item": "Antiseptic cream",
        "quantity": "1 tube",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "For cleaning cuts and grazes to prevent infection before dressing them.",
        "lengths": "all"
      },
      {
        "item": "Hand sanitiser / gel",
        "quantity": "250ml bottle",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Important for hygiene where hand-washing facilities may be limited on project sites.",
        "lengths": "all"
      },
      {
        "item": "Antihistamine or hydrocortisone 1% cream",
        "quantity": "1 tube",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "A topical cream to relieve itching and irritation from insect bites.",
        "lengths": "all"
      },
      {
        "item": "Antihistamine tablets",
        "quantity": "4 packs",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "For allergic reactions and insect bites/stings.",
        "lengths": "all",
        "quantityByLength": {
          "10": "4 packs",
          "7": "4 packs",
          "5": "2 packs",
          "4": "1 pack",
          "4-new": "1 pack",
          "8": "4 packs"
        }
      },
      {
        "item": "Vaseline",
        "quantity": "1 small tin",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Useful for chafing, dry lips and minor skin protection – a small tin is enough.",
        "lengths": "all"
      },
      {
        "item": "Scissors",
        "quantity": "1",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Small first aid scissors for cutting tape, plasters or clothing in an emergency.",
        "lengths": "all"
      },
      {
        "item": "Tweezers",
        "quantity": "1",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Useful for removing splinters, thorns or ticks.",
        "lengths": "all"
      },
      {
        "item": "Prescription medication (incl. EpiPens)",
        "quantity": "Enough for the Expedition + 2 weeks",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Bring enough for the full Expedition plus extra time in case of travel delays or lost/damaged medication. Let the Expedition Team know in advance if you're taking prescription medication. Speak to your doctor before you travel about taking your specific medication abroad.",
        "lengths": "all"
      },
      {
        "item": "Body wash / soap",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Basic hygiene essential – try to bring biodegradable or eco-friendly options where possible.",
        "lengths": "all"
      },
      {
        "item": "Shampoo / conditioner",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Shampoo/conditioner bars take up minimal space and are more eco-friendly than bottles – available from stores like LUSH or Holland & Barrett.",
        "lengths": "all"
      },
      {
        "item": "Toothbrush",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Bring a basic toothbrush. Electric toothbrushes aren't recommended, as you won't be able to charge them.",
        "lengths": "all"
      },
      {
        "item": "Toothpaste",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Basic hygiene essential – try to bring biodegradable or eco-friendly options where possible.",
        "lengths": "all"
      },
      {
        "item": "Deodorant",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Basic hygiene essential – try to bring biodegradable or eco-friendly options where possible.",
        "lengths": "all"
      },
      {
        "item": "Laundry soap (bar / liquid / powder)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Basic hygiene essential – try to bring biodegradable or eco-friendly options where possible.",
        "lengths": "all"
      },
      {
        "item": "Insect repellent (50% DEET)",
        "quantity": "1 x small (50–90ml)\n1 x large (100–150ml)",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Look for a strong DEET concentration – this can be expensive or hard to find in-country, so bring enough for the full Expedition.",
        "lengths": "all"
      },
      {
        "item": "Sunscreen / sunblock (min. SPF30)",
        "quantity": "2 x 200–250ml",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Minimum SPF30 – sunscreen can be pricey to buy locally, so pack enough to last, especially for the trek phase.",
        "lengths": "all"
      },
      {
        "item": "Menstrual products",
        "quantity": "See Menstrual Cycle Recommendations",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "See our Menstrual Cycle Recommendations guide for which products to bring and how to manage them on Expedition.",
        "lengths": "all",
        "link": {
          "label": "Menstrual Cycle Recommendations",
          "url": "https://raleighinternational.org/wp-content/uploads/2026/12/Menstrual-Cycle-Recommendations.pdf"
        }
      },
      {
        "item": "Playing cards / games",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Great for filling downtime in the evenings and bonding with the team.",
        "lengths": "all"
      },
      {
        "item": "Journal / pen / pencil / sketch pad",
        "quantity": "1 set",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for notes during training and project planning, and for keeping entertained when there's no phone signal. Bring writing paper so you can write home too.",
        "lengths": "all"
      },
      {
        "item": "Book",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Great for filling downtime in the evenings, and you can set up a book swap with the rest of your team! Kindles aren't recommended due to the lack of charging facilities.",
        "lengths": "all"
      },
      {
        "item": "Nailbrush (for nails and washing clothes)",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Very useful for hand-washing clothes, especially sweaty areas and stubborn stains.",
        "lengths": "all"
      },
      {
        "item": "Trekking poles",
        "quantity": "1 pair",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A matter of personal preference – some Venturers find these help on steep or uneven ground. A sturdy stick picked up locally works just as well.",
        "lengths": "all"
      },
      {
        "item": "Pyjamas",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Something comfortable to sleep in at night – remember you'll be sharing tents and sleeping in communal spaces.",
        "lengths": "all"
      },
      {
        "item": "Beanie hat",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": 3,
        "description": "A warm hat for cold mornings and evenings during the cooler cycle.",
        "lengths": "all"
      },
      {
        "item": "Inflatable pillow (or old pillowcase to stuff with clothes)",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Make the nights a bit more comfortable by bringing a travel pillow that packs down small, or an old pillowcase that you can stuff with clothes at night.",
        "lengths": "all"
      },
      {
        "item": "String / paracord",
        "quantity": "10–15m",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for improvising washing lines and hanging mosquito nets. Paracord is more hard-wearing and reusable than standard string. No more than 15m is needed.",
        "lengths": "all"
      },
      {
        "item": "Nicer set of clothes for Fieldbase / travelling",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Worth having one clean, presentable outfit for changeovers, community events, and travel days.",
        "lengths": "all"
      },
      {
        "item": "Warm gloves",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "clothing",
        "cycle": 3,
        "description": "Warm gloves useful for cold mornings and evenings.",
        "lengths": "all"
      },
      {
        "item": "Pegs (for clothes washing)",
        "quantity": "10–15",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Bring pegs so you can easily hang up your washing.",
        "lengths": "all"
      },
      {
        "item": "Sewing kit",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for repairing kit and clothing throughout the Expedition. A cheap non-branded kit is fine.",
        "lengths": "all"
      },
      {
        "item": "Padlock (TSA-approved)",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for securing kit while travelling and in storage. If transiting through the USA, make sure it's TSA-approved or it may be broken during customs searches.",
        "lengths": "all"
      },
      {
        "item": "Penknife or multi-tool (blade under 2 inches)",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Handy for general use – an inexpensive multi-tool with a blade under 2 inches, can opener and scissors is ideal. Must go in hold luggage, not hand luggage.",
        "lengths": "all"
      },
      {
        "item": "Bungee cords",
        "quantity": "2",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Elasticated cords with hooks, useful for securing equipment and rigging shelters. One or two is plenty.",
        "lengths": "all"
      },
      {
        "item": "Watch with an alarm",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "There will be a lot of early mornings, so a watch with an alarm is recommended – a cheap plastic one is fine. Look for one with a light that is water-resistant. Don't bring a smartwatch, as charging facilities aren't available.",
        "lengths": "all"
      },
      {
        "item": "Travel holdall / rucksack cover bag",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A lightweight cover bag that protects your rucksack's straps during flights and can be padlocked for extra security. Make sure its capacity is bigger than your rucksack. Can be left at Fieldbase during trek.",
        "lengths": "all"
      },
      {
        "item": "Camera",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "As phones aren't allowed on project, a camera is a great way to capture the Expedition. Bring spare batteries and enough memory cards, plus a waterproof case. Battery-operated cameras are best, but rechargeable batteries can be charged at Fieldbase – just bring a few extra so they last for one Phase. Avoid bringing extremely expensive kit as we can't guarantee safe storage for bulky high-value items.",
        "lengths": "all"
      },
      {
        "item": "Other shoes (e.g. trainers / flip-flops)",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Comfortable alternatives to boots/sandals for relaxing at Fieldbase, e.g. trainers or flip-flops.",
        "lengths": "all"
      }
    ],
    "borneo": [
      {
        "item": "Rucksack (65–85 litres)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "This is a key bit of equipment, especially during trek when you'll carry 15–25kg of group kit. Look for: top-loading (a side-loading 'travel pack' won't support your back properly), 65–85 litre capacity depending on your body size, an adjustable back length, and comfortable, padded straps. This needs to fit ALL your kit inside it, so it's worth investing in a good one rather than borrowing an old or ill-fitting bag.",
        "lengths": "all"
      },
      {
        "item": "Day bag (30 litres)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Essential for carrying sunscreen, water bottle etc. to the project site each day, and doubles as your hand luggage on flights. An old school/college bag is fine – no need to buy new.",
        "lengths": "all"
      },
      {
        "item": "Sleeping bag (1 season)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Choose a synthetic bag (down bags are harder to dry and deteriorate in humid conditions). The comfort rating should suit the destination's temperature range – ask us if unsure. You'll be sleeping in this most nights of the Expedition.",
        "lengths": "all"
      },
      {
        "item": "Sleeping bag liner",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Keeps your sleeping bag clean and is far easier to wash. A cheap DIY option: fold a cotton sheet in half lengthways and stitch the long sides together, or use an old single duvet cover.",
        "lengths": "all"
      },
      {
        "item": "Roll / sleeping mat",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Full-length mats are best – remember you'll be sleeping on this for weeks. Foam mats are cheap (under £5); self-inflating mats are comfier but pricier and can puncture (bring a repair kit if so).",
        "lengths": "all"
      },
      {
        "item": "Mosquito net (box-shaped)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Reduces the risk of insect-borne illness while sleeping. A box-shaped net is easiest to put up since it attaches at all four corners. It must be pre-treated with permethrin – buy a treatment bottle separately if using an old/untreated net.",
        "lengths": "all"
      },
      {
        "item": "String / paracord",
        "quantity": "10–15m",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for improvising washing lines and hanging mosquito nets. Paracord is more hard-wearing and reusable than standard string. No more than 15m is needed.",
        "lengths": "all"
      },
      {
        "item": "Dry bags & rucksack liner",
        "quantity": "2–3",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Waterproof bags you pack inside your rucksack to keep kit dry. Bring 2–3 in a mix of sizes – one small (camera/notepad), one larger (sleeping bag/clothes change). A rucksack liner is an alternative and should match your rucksack's capacity.",
        "lengths": "all"
      },
      {
        "item": "Water containers (wide-mouthed)",
        "quantity": "3 (1 litre each)",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Bring a mix of hard bottles and collapsible containers to carry at least 3 litres. Collapsible containers pack down small when empty. You'll always be asked to drink purified water on Expedition (1 puritab = 1 litre).",
        "lengths": "all"
      },
      {
        "item": "Head torch + spare batteries",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Essential as there's rarely electricity on project sites – keeps your hands free. Bring at least one set of spare batteries. LED bulbs use less power, and a red-light setting attracts fewer insects at night. Worth packing a cheap backup hand torch too.",
        "lengths": "all"
      },
      {
        "item": "Mess tin / travel bowl",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A mess tin or bowl for eating on project and during each phase. It doesn't need to be metal: a lightweight camping bowl or one from home is fine. Mess tins are available from camping shops.",
        "lengths": "all"
      },
      {
        "item": "Mug",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "For hot drinks (tea, coffee etc.). Bring a plastic camping mug – a ceramic mug from home will easily break. A small thermos/flask also works well.",
        "lengths": "all"
      },
      {
        "item": "Cutlery (knife/fork/spoon)",
        "quantity": "1 set",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Bring a knife, fork and spoon – a set from home is fine. Camping 'sporks' can be flimsy and may need replacing.",
        "lengths": "all"
      },
      {
        "item": "Sunglasses",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "It's likely to be bright and sunny – make sure lenses have effective UV protection. A hard case is worth bringing.",
        "lengths": "all"
      },
      {
        "item": "Prescription glasses*",
        "quantity": "1 (plus spare)",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Bring a spare pair if possible, both in hard cases. Contact lenses are not recommended due to the higher risk of infection in a dirtier environment.",
        "lengths": "all",
        "note": "*If applicable"
      },
      {
        "item": "Toiletries & wash stuff",
        "quantity": "1 set",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Hygiene is crucial on Expedition. Bring the essentials, with opportunities to restock certain items (e.g. toothpaste) during changeovers.",
        "lengths": "all"
      },
      {
        "item": "Quick-dry towel",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Lightweight, compact, quick-drying travel towels are recommended over a normal cotton towel. A sarong is a popular lightweight alternative that doubles as a blanket.",
        "lengths": "all"
      },
      {
        "item": "Watch with an alarm",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "There will be a lot of early mornings, so a watch with an alarm is recommended – a cheap plastic one is fine. Look for one with a light that is water-resistant.",
        "lengths": "all"
      },
      {
        "item": "Photocopies of key documents",
        "quantity": "1 set",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Keep copies of your passport photo page, vaccination dates, bank/card emergency contacts, insurance policy and emergency contact number, and a spare flight e-ticket, separate from the originals in case anything is lost or stolen.",
        "lengths": "all"
      },
      {
        "item": "First aid kit",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "You must bring your own personal first aid kit – buy a pre-made kit and add any missing items, or assemble the items individually and store in a wash bag.",
        "lengths": "all"
      },
      {
        "item": "Money",
        "quantity": "See Spending Money Guidance",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Raleigh covers your in-country travel, accommodation and food. Bring some spending money for extras like souvenirs, snacks and toiletries – see the detailed guidance for recommended amounts, which vary by Expedition length.",
        "lengths": "all",
        "link": {
          "label": "Spending Money Guidance",
          "url": "https://raleighinternational.org/wp-content/uploads/2026/12/Borneo-Spending-Money-Guidance.pdf"
        }
      },
      {
        "item": "Sewing kit",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for repairing kit and clothing throughout the Expedition. A cheap non-branded kit is fine.",
        "lengths": "all"
      },
      {
        "item": "Padlock",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for securing kit while travelling and in storage. If transiting through the USA, make sure it's TSA-approved or it may be broken during customs searches.",
        "lengths": "all"
      },
      {
        "item": "Penknife or multi-tool",
        "quantity": "1 (blade under 2 inches)",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Handy for general use – an inexpensive multi-tool with a blade under 2 inches, can opener and scissors is ideal. Must go in hold luggage, not hand luggage.",
        "lengths": "all"
      },
      {
        "item": "Travel holdall / rucksack cover bag",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A lightweight cover bag that protects your rucksack's straps during flights and can be padlocked for extra security. Make sure its capacity is bigger than your rucksack. Can be left at Fieldbase during trek.",
        "lengths": "all"
      },
      {
        "item": "Camera",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "As phones aren't allowed on project, a camera is a great way to capture the Expedition. Avoid expensive/bulky items like tablets or laptops as we can't securely store high-value items. Bring spare batteries and enough memory cards, plus a waterproof case.",
        "lengths": "all"
      },
      {
        "item": "Gaffer / duct tape",
        "quantity": "1 roll",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for repairing almost anything – tents, bags, kit. A non-branded roll saves money.",
        "lengths": "all"
      },
      {
        "item": "Bungee cords",
        "quantity": "2",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Elasticated cords with hooks, useful for securing equipment and rigging shelters. One or two is plenty.",
        "lengths": "all"
      },
      {
        "item": "Trekking poles",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A matter of personal preference – some Venturers find these help on steep or uneven ground. A sturdy stick picked up locally works just as well.",
        "lengths": "all"
      },
      {
        "item": "Playing cards / games",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Great for filling downtime in the evenings and bonding with the team.",
        "lengths": "all"
      },
      {
        "item": "Journal / pen / pencil / paper",
        "quantity": "1 set",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for notes during training and project planning, and for keeping entertained when there's no phone signal. Bring writing paper so you can write home too.",
        "lengths": "all"
      },
      {
        "item": "Spare laces",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful backup in case your boot laces break mid-Expedition. They take up almost no space.",
        "lengths": "all"
      },
      {
        "item": "Inflatable pillow",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A small luxury – a dry bag stuffed with clothes or your fleece works just as well if you'd rather save the space.",
        "lengths": "all"
      },
      {
        "item": "Umbrella",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Handy in Borneo's heavy rain, particularly around Fieldbase. Not practical to use on trek.",
        "lengths": "all"
      },
      {
        "item": "Soap",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Basic hygiene essential – try to bring biodegradable or eco-friendly options where possible. Basic toiletries are available at the shop within walking distance of Fieldbase.",
        "lengths": "all"
      },
      {
        "item": "Shampoo / conditioner",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Shampoo/conditioner bars take up minimal space and are more eco-friendly than bottles – available from stores like LUSH or Holland & Barrett. Basic toiletries are available at the shop within walking distance of Fieldbase.",
        "lengths": "all"
      },
      {
        "item": "Toothbrush",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Standard hygiene essential for the whole Expedition.",
        "lengths": "all"
      },
      {
        "item": "Toothpaste",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "You can usually restock this during changeovers in town if you run low. Basic toiletries are available at the shop within walking distance of Fieldbase.",
        "lengths": "all"
      },
      {
        "item": "Deodorant",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Choose unscented or low-fragrance options where possible, as strong scents can attract insects. Basic toiletries are available at the shop within walking distance of Fieldbase.",
        "lengths": "all"
      },
      {
        "item": "Insect repellent",
        "quantity": "2–3 x 200ml",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Look for a strong DEET concentration – this can be expensive or hard to find in-country, so bring enough for the full Expedition.",
        "lengths": "all"
      },
      {
        "item": "Sunscreen / sunblock (min. SPF50)",
        "quantity": "2 x 200ml",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Minimum SPF30 (or SPF50 in tropical climates) – sunscreen can be pricey to buy locally, so pack enough to last, especially for the trek phase.",
        "lengths": "all"
      },
      {
        "item": "Eco-friendly laundry wash bar / gel",
        "quantity": "1–2",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "An eco-friendly wash bar or gel lets you hand-wash clothes on project without harming local water sources. Basic laundry soap is available at the shop within walking distance of Fieldbase.",
        "lengths": "all"
      },
      {
        "item": "Wet wipes (biodegradable)",
        "quantity": "Min. 1 packet",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Handy for a quick clean when there's no opportunity to wash – must be biodegradable to avoid harming the local environment.",
        "lengths": "all"
      },
      {
        "item": "Menstrual products",
        "quantity": "See Menstrual Cycle Recommendations",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "See our Menstrual Cycle Recommendations guide for which products to bring and how to manage them on Expedition.",
        "lengths": "all",
        "link": {
          "label": "Menstrual Cycle Recommendations",
          "url": "https://raleighinternational.org/wp-content/uploads/2026/12/Menstrual-Cycle-Recommendations.pdf"
        }
      },
      {
        "item": "Oral rehydration sachets",
        "quantity": "30",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Sachets like Dioralyte help you rehydrate quickly if you're unwell in the heat or after a stomach bug.",
        "lengths": "all"
      },
      {
        "item": "Electrolyte tablets",
        "quantity": "50–70 (1 per day)",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Replace salts and minerals lost through sweating in Borneo's heat and humidity – cheap tablets from a supermarket or outdoor store are fine.",
        "lengths": "all"
      },
      {
        "item": "Water purification tablets (1 litre each)",
        "quantity": "10 strips of 10 tablets",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Each group is given purification droplets/tablets for large quantities of water, but you need your own small personal supply for emergencies. Cheap chlorine-based puritabs can be bought online.",
        "lengths": "all"
      },
      {
        "item": "Pain relief tablets (paracetamol/ibuprofen)",
        "quantity": "2 packets each (max. 32 tablets)",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Standard paracetamol/ibuprofen for headaches, muscle aches and minor pain.",
        "lengths": "all"
      },
      {
        "item": "Loperamide (e.g. Imodium)",
        "quantity": "1 packet",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "For managing an upset stomach – useful during trek when access to a toilet is limited.",
        "lengths": "all"
      },
      {
        "item": "Blister plasters",
        "quantity": "Min. 10 large",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Specialist plasters that cushion and protect blisters, particularly important during the trek phase when you'll be walking long distances daily.",
        "lengths": "all"
      },
      {
        "item": "Zinc oxide tape (min 5cm wide)",
        "quantity": "1–2 rolls",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Tape used to protect feet from blisters (often applied before trek) and for general strapping/repairs.",
        "lengths": "all"
      },
      {
        "item": "Anti-fungal foot powder",
        "quantity": "20–50ml/g",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Helps keep feet dry to prevent fungal infections like athlete's foot, especially useful in hot, humid conditions.",
        "lengths": "all"
      },
      {
        "item": "Plasters",
        "quantity": "1 packet",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Standard plasters for minor cuts and grazes.",
        "lengths": "all"
      },
      {
        "item": "Antiseptic spray",
        "quantity": "50–100ml or 1 tube",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "For cleaning cuts and grazes to prevent infection before dressing them.",
        "lengths": "all"
      },
      {
        "item": "Antiseptic wipes",
        "quantity": "10–20",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "For cleaning cuts and grazes to prevent infection before dressing them.",
        "lengths": "all"
      },
      {
        "item": "Hand sanitiser / gel",
        "quantity": "250ml bottle",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Important for hygiene where hand-washing facilities may be limited on project sites.",
        "lengths": "all"
      },
      {
        "item": "Antihistamine tablets",
        "quantity": "1 pack",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "For allergic reactions and insect bites/stings.",
        "lengths": "all"
      },
      {
        "item": "Antihistamine or hydrocortisone 1% cream",
        "quantity": "1 tube",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "A topical cream to relieve itching and irritation from insect bites.",
        "lengths": "all"
      },
      {
        "item": "Prescription medication / EpiPens",
        "quantity": "Enough for Expedition + 2 weeks",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Bring enough for the full Expedition plus extra time in case of travel delays or lost/damaged medication. Let the Expedition Team know in advance if you're taking prescription medication. Speak to your doctor before you travel about taking your specific medication abroad.",
        "lengths": "all"
      },
      {
        "item": "Scissors",
        "quantity": "1",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Small first aid scissors for cutting tape, plasters or clothing in an emergency.",
        "lengths": "all"
      },
      {
        "item": "Tweezers",
        "quantity": "1",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Useful for removing splinters, thorns or ticks.",
        "lengths": "all"
      },
      {
        "item": "Conforming bandage (100mm)",
        "quantity": "2",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "A conforming bandage for securing dressings or supporting minor sprains.",
        "lengths": "all"
      },
      {
        "item": "Vaseline",
        "quantity": "1 small tin (20g)",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Useful for chafing, dry lips and minor skin protection – a small tin is enough.",
        "lengths": "all"
      },
      {
        "item": "Walking boots (broken in)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A key investment alongside your rucksack – make sure boots are comfortable, offer ankle support, and are broken in with several short walks (up to 5 miles) before you arrive. Avoid Timberland/Caterpillar-style work boots as they're not suitable for hiking.",
        "lengths": "all"
      },
      {
        "item": "Sandals or Crocs (covered toe & ankle strap)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Must have toe and ankle straps to stay on your feet and dry out easily – used for washing and river crossings. Crocs with a closed toe are a good choice in jungle environments to keep insects off your feet.",
        "lengths": "all"
      },
      {
        "item": "Lightweight long-sleeved tops / shirts",
        "quantity": "1–2",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Worn at dusk and dawn to protect against mosquitoes, and during the day for sun protection. Lightweight, quick-dry fabric is ideal. A cheaper alternative is mosquito-repellent arm sleeves, which are also great for sun protection when your sun cream and insect repellent are being sweated off – packs of 4 start from around £5.99 online.",
        "lengths": "all"
      },
      {
        "item": "T-shirts (quick-dry, must cover shoulders)",
        "quantity": "3–4",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Must cover the shoulders and dry quickly – old, cheap tops work just as well as expensive brands.",
        "lengths": "all"
      },
      {
        "item": "Fleece / jumper (for travel)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Temperatures drop at night and in the mornings, especially in the jungle – fleece dries faster than a thick hoody and is also useful for travel days. In Borneo, including on trek, it can drop to 12°C at night. A fleece is also handy after you've been soaked by torrential rain, and can double as a pillow.",
        "lengths": "all"
      },
      {
        "item": "Trousers (quick-dry)",
        "quantity": "2 (1 for hiking, 1 for relaxing)",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Bring at least one pair suited to trekking (quick-dry hiking trousers) and a lighter pair for relaxing at Fieldbase. Avoid jeans on project – they're too hot and slow to dry. Zip-off trousers that convert to shorts save packing space.",
        "lengths": "all"
      },
      {
        "item": "Shorts (to the knee)",
        "quantity": "2–3",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Must reach the knee for cultural sensitivity on community projects – quick-dry sports shorts with cargo pockets are ideal.",
        "lengths": "all"
      },
      {
        "item": "Socks (walking + normal)",
        "quantity": "3–4 x walking, 4 x normal",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Bring a mix of walking socks (for trek and long days on your feet) and normal cotton socks (cooler, for evenings).",
        "lengths": "all"
      },
      {
        "item": "Underwear",
        "quantity": "4–7",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Bring enough to last the Expedition, plus a spare set to leave at Fieldbase. Dark colours hide dirt better.",
        "lengths": "all"
      },
      {
        "item": "Bras (sports bras recommended)",
        "quantity": "2–3",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Sports bras are generally found to be more comfortable for active days.",
        "lengths": "all"
      },
      {
        "item": "Work / garden gloves",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Hard-wearing gloves for manual work on project sites – available cheaply from hardware stores or supermarkets.",
        "lengths": "all"
      },
      {
        "item": "Hat (wide-brimmed)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A wide brim protects your face and neck from sun and rain.",
        "lengths": "all"
      },
      {
        "item": "Lightweight waterproof jacket",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A lightweight waterproof jacket or poncho for wet weather – jackets are more practical, ponchos cover more of your kit but restrict movement.",
        "lengths": "all"
      },
      {
        "item": "Swimming costume / bikini / rash vest",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Needed for washing in rivers/streams as well as any swimming. Board shorts or a costume with a T-shirt over the top may be more culturally appropriate on projects.",
        "lengths": "all"
      },
      {
        "item": "Other shoes (trainers / flip-flops / Crocs)",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Comfortable alternatives to boots/sandals for relaxing at Fieldbase, e.g. trainers or flip-flops.",
        "lengths": "all"
      },
      {
        "item": "Set of clothes for Fieldbase / travelling",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Worth having one clean, presentable outfit for changeovers, community events, and travel days.",
        "lengths": "all"
      }
    ],
    "legacies": [
      {
        "item": "Rucksack (65–85 litres)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "This is a key bit of equipment, especially during trek when you'll carry 15–25kg of group kit. Look for: top-loading (a side-loading 'travel pack' won't support your back properly), 65–85 litre capacity depending on your body size, an adjustable back length, and comfortable, padded straps. This needs to fit ALL your kit inside it, so it's worth investing in a good one rather than borrowing an old or ill-fitting bag.",
        "lengths": "all"
      },
      {
        "item": "Day bag",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Essential for carrying sunscreen, water bottle etc. to the project site each day, and doubles as your hand luggage on flights. An old school/college bag is fine – no need to buy new.",
        "lengths": "all"
      },
      {
        "item": "Sleeping bag (2-3 seasons)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Choose a synthetic bag (down bags are harder to dry and deteriorate in humid conditions). The comfort rating should suit the destination's temperature range – ask us if unsure. You'll be sleeping in this most nights of the Expedition.",
        "lengths": "all"
      },
      {
        "item": "Sleeping bag liner",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Keeps your sleeping bag clean and is far easier to wash. A cheap DIY option: fold a cotton sheet in half lengthways and stitch the long sides together, or use an old single duvet cover.",
        "lengths": "all"
      },
      {
        "item": "Roll / sleeping mat",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Full-length mats are best – remember you'll be sleeping on this for weeks. Foam mats are cheap (under £5); self-inflating mats are comfier but pricier and can puncture (bring a repair kit if so).",
        "lengths": "all"
      },
      {
        "item": "Dry bags & rucksack liner",
        "quantity": "2–3",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Waterproof bags you pack inside your rucksack to keep kit dry. Bring 2–3 in a mix of sizes – one small (camera/notepad), one larger (sleeping bag/clothes change). A rucksack liner is an alternative and should match your rucksack's capacity.",
        "lengths": "all"
      },
      {
        "item": "Water containers",
        "quantity": "2–3 (3 litres min)",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Bring a mix of hard bottles and collapsible containers to carry at least 3 litres. Collapsible containers pack down small when empty. You'll always be asked to drink purified water on Expedition (1 puritab = 1 litre).",
        "lengths": "all"
      },
      {
        "item": "Head torch + spare batteries",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Essential as there's rarely electricity on project sites – keeps your hands free. Bring at least one set of spare batteries. LED bulbs use less power, and a red-light setting attracts fewer insects at night. Worth packing a cheap backup hand torch too.",
        "lengths": "all"
      },
      {
        "item": "Mess tin / bowl",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A mess tin or bowl for eating on project and during each phase. It doesn't need to be metal: a lightweight camping bowl or one from home is fine. Mess tins are available from camping shops.",
        "lengths": "all"
      },
      {
        "item": "Mug",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "For hot drinks (tea, coffee etc.). Bring a plastic camping mug – a ceramic mug from home will easily break. A small thermos/flask also works well.",
        "lengths": "all"
      },
      {
        "item": "Cutlery (knife/fork/spoon)",
        "quantity": "1 set",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Bring a knife, fork and spoon – a set from home is fine. Camping 'sporks' can be flimsy and may need replacing.",
        "lengths": "all"
      },
      {
        "item": "Sunglasses",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "It's likely to be bright and sunny – make sure lenses have effective UV protection. A hard case is worth bringing.",
        "lengths": "all"
      },
      {
        "item": "Prescription glasses*",
        "quantity": "1 (plus spare)",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Bring a spare pair if possible, both in hard cases. Contact lenses are not recommended due to the higher risk of infection in a dirtier environment.",
        "lengths": "all",
        "note": "*If applicable"
      },
      {
        "item": "Toiletries & wash stuff",
        "quantity": "1 set",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Hygiene is crucial on Expedition. Bring the essentials, with opportunities to restock certain items (e.g. toothpaste) during changeovers.",
        "lengths": "all"
      },
      {
        "item": "Towel",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Lightweight, compact, quick-drying travel towels are recommended over a normal cotton towel. A sarong is a popular lightweight alternative that doubles as a blanket.",
        "lengths": "all"
      },
      {
        "item": "Watch with an alarm (if not taking a phone)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "There'll be early starts, so a watch with an alarm is handy. If you're bringing a phone to use as your watch/camera, you can leave this at home.",
        "lengths": "all"
      },
      {
        "item": "Power bank (20,000mAh)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for topping up a phone or camera where charging points are limited on placement – a 20,000mAh bank will typically manage 4–5 full phone charges.",
        "lengths": "all"
      },
      {
        "item": "Photocopies of key documents",
        "quantity": "1 set",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Keep copies of your passport photo page, vaccination dates, bank/card emergency contacts, insurance policy and emergency contact number, and a spare flight e-ticket, separate from the originals in case anything is lost or stolen.",
        "lengths": "all"
      },
      {
        "item": "Water purification tablets",
        "quantity": "15",
        "category": "essential",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Each group is given purification droplets/tablets for large quantities of water, but you need your own small personal supply for emergencies. Cheap chlorine-based puritabs can be bought online.",
        "lengths": "all"
      },
      {
        "item": "Penknife or multi-tool",
        "quantity": "1 (blade under 2 inches)",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Handy for general use – an inexpensive multi-tool with a blade under 2 inches, can opener and scissors is ideal. Must go in hold luggage, not hand luggage.",
        "lengths": "all"
      },
      {
        "item": "Travel holdall / rucksack cover bag",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A lightweight cover bag that protects your rucksack's straps during flights and can be padlocked for extra security. Make sure its capacity is bigger than your rucksack. Can be left at Fieldbase during trek.",
        "lengths": "all"
      },
      {
        "item": "Camera",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A nice way to capture memories from the trip – your phone camera works just as well if you'd rather not carry a separate device.",
        "lengths": "all"
      },
      {
        "item": "Mosquito net",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Reduces the risk of insect-borne illness while sleeping. A box-shaped net is easiest to put up since it attaches at all four corners. It must be pre-treated with permethrin – buy a treatment bottle separately if using an old/untreated net.",
        "lengths": "all"
      },
      {
        "item": "Trekking poles",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A matter of personal preference – some Venturers find these help on steep or uneven ground. A sturdy stick picked up locally works just as well.",
        "lengths": "all"
      },
      {
        "item": "Playing cards / games",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Great for filling downtime in the evenings and bonding with the team.",
        "lengths": "all"
      },
      {
        "item": "Journal / pen / pencil / paper",
        "quantity": "1 set",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful for notes during training and project planning, and for keeping entertained when there's no phone signal. Bring writing paper so you can write home too.",
        "lengths": "all"
      },
      {
        "item": "Spare laces",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "Useful backup in case your boot laces break mid-Expedition. They take up almost no space.",
        "lengths": "all"
      },
      {
        "item": "Inflatable pillow",
        "quantity": "1",
        "category": "optional",
        "subcategory": "personal",
        "cycle": "all",
        "description": "A small luxury – a dry bag stuffed with clothes or your fleece works just as well if you'd rather save the space.",
        "lengths": "all"
      },
      {
        "item": "Soap",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Basic hygiene essential – try to bring biodegradable or eco-friendly options where possible.",
        "lengths": "all"
      },
      {
        "item": "Shampoo / conditioner",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Shampoo/conditioner bars take up minimal space and are more eco-friendly than bottles – available from stores like LUSH or Holland & Barrett.",
        "lengths": "all"
      },
      {
        "item": "Toothbrush",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Standard hygiene essential for the whole Expedition.",
        "lengths": "all"
      },
      {
        "item": "Toothpaste",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "You can usually restock this during changeovers in town if you run low.",
        "lengths": "all"
      },
      {
        "item": "Deodorant",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Choose unscented or low-fragrance options where possible, as strong scents can attract insects.",
        "lengths": "all"
      },
      {
        "item": "Insect repellent",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Look for a strong DEET concentration – this can be expensive or hard to find in-country, so bring enough for the full Expedition. Bring it whatever the cycle – you'll need it throughout.",
        "lengths": "all"
      },
      {
        "item": "Sunscreen / sunblock (min. SPF30)",
        "quantity": "1 x 200ml",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "Minimum SPF30 (or SPF50 in tropical climates) – sunscreen can be pricey to buy locally, so pack enough to last, especially for the trek phase.",
        "lengths": "all"
      },
      {
        "item": "Eco-friendly laundry wash bar / gel",
        "quantity": "1",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "An eco-friendly wash bar or gel lets you hand-wash clothes on project without harming local water sources.",
        "lengths": "all"
      },
      {
        "item": "Menstrual products",
        "quantity": "See Menstrual Cycle Recommendations",
        "category": "essential",
        "subcategory": "toiletries",
        "cycle": "all",
        "description": "See our Menstrual Cycle Recommendations guide for which products to bring and how to manage them on Expedition.",
        "lengths": "all",
        "link": {
          "label": "Menstrual Cycle Recommendations",
          "url": "https://raleighinternational.org/wp-content/uploads/2026/12/Menstrual-Cycle-Recommendations.pdf"
        }
      },
      {
        "item": "Oral rehydration sachets",
        "quantity": "10",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Sachets like Dioralyte help you rehydrate quickly if you're unwell in the heat or after a stomach bug.",
        "lengths": "all"
      },
      {
        "item": "Pain relief tablets (paracetamol/ibuprofen)",
        "quantity": "1 packet",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Standard paracetamol/ibuprofen for headaches, muscle aches and minor pain.",
        "lengths": "all"
      },
      {
        "item": "Blister plasters",
        "quantity": "Min. 10 large",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Specialist plasters that cushion and protect blisters, particularly important during the trek phase when you'll be walking long distances daily.",
        "lengths": "all"
      },
      {
        "item": "Zinc oxide tape (min 5cm wide)",
        "quantity": "1 roll",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Tape used to protect feet from blisters (often applied before trek) and for general strapping/repairs.",
        "lengths": "all"
      },
      {
        "item": "Plasters",
        "quantity": "1 packet",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Standard plasters for minor cuts and grazes.",
        "lengths": "all"
      },
      {
        "item": "Anti-fungal foot powder",
        "quantity": "20–50ml/g",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Helps keep feet dry to prevent fungal infections like athlete's foot, especially useful in hot, humid conditions.",
        "lengths": "all"
      },
      {
        "item": "Antiseptic spray / cream",
        "quantity": "50–100ml or 1 tube",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "For cleaning cuts and grazes to prevent infection before dressing them.",
        "lengths": "all"
      },
      {
        "item": "Hand sanitiser / gel",
        "quantity": "250ml bottle",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Important for hygiene where hand-washing facilities may be limited on project sites.",
        "lengths": "all"
      },
      {
        "item": "Antihistamine tablets",
        "quantity": "1 pack",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "For allergic reactions and insect bites/stings.",
        "lengths": "all"
      },
      {
        "item": "Antihistamine or hydrocortisone 1% cream",
        "quantity": "1 tube",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "A topical cream to relieve itching and irritation from insect bites.",
        "lengths": "all"
      },
      {
        "item": "Prescription medication / EpiPens",
        "quantity": "Enough for Expedition + 1 week",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Bring enough for the full Expedition plus extra time in case of travel delays or lost/damaged medication. Let the Expedition Team know in advance if you're taking prescription medication. Speak to your doctor before you travel about taking your specific medication abroad.",
        "lengths": "all"
      },
      {
        "item": "Scissors",
        "quantity": "1",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Small first aid scissors for cutting tape, plasters or clothing in an emergency.",
        "lengths": "all"
      },
      {
        "item": "Tweezers",
        "quantity": "1",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Useful for removing splinters, thorns or ticks.",
        "lengths": "all"
      },
      {
        "item": "Conforming bandage (100mm)",
        "quantity": "2",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "A conforming bandage for securing dressings or supporting minor sprains.",
        "lengths": "all"
      },
      {
        "item": "Vaseline",
        "quantity": "1 small tub (20g)",
        "category": "essential",
        "subcategory": "firstaid",
        "cycle": "all",
        "description": "Useful for chafing, dry lips and minor skin protection – a small tin is enough.",
        "lengths": "all"
      },
      {
        "item": "Walking boots (broken in)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A key investment alongside your rucksack – make sure boots are comfortable, offer ankle support, and are broken in with several short walks (up to 5 miles) before you arrive. Avoid Timberland/Caterpillar-style work boots as they're not suitable for hiking.",
        "lengths": "all"
      },
      {
        "item": "Sandals (toe and ankle straps)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Must have toe and ankle straps to stay on your feet and dry out easily – used for washing and river crossings. Crocs with a closed toe are a good choice in jungle environments to keep insects off your feet.",
        "lengths": "all"
      },
      {
        "item": "Long-sleeved tops / shirts",
        "quantity": "2",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Worn at dusk and dawn to protect against mosquitoes, and during the day for sun protection. Lightweight, quick-dry fabric is ideal. You'll need an extra one during Cycle 2, when it's cooler.",
        "lengths": "all"
      },
      {
        "item": "T-shirts",
        "quantity": "3–4",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Must cover the shoulders and dry quickly – old, cheap tops work just as well as expensive brands.",
        "lengths": "all"
      },
      {
        "item": "Fleece / jumper",
        "quantity": "2",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Temperatures drop at night and in the mornings, especially at altitude or in the jungle – fleece dries faster than a thick hoody and is also useful for travel days. You'll need an extra one during Cycle 2, when it's cooler.",
        "lengths": "all"
      },
      {
        "item": "Warm jacket",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "An extra warm layer needed only for the cooler cycle – pack this in addition to your fleece if travelling during that period.",
        "lengths": "all"
      },
      {
        "item": "Thermal leggings & top",
        "quantity": "1 set",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A base layer for cold nights and mornings during the cooler cycle – not required for warmer cycles.",
        "lengths": "all"
      },
      {
        "item": "Trousers",
        "quantity": "2",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Bring at least one pair suited to trekking (quick-dry hiking trousers) and a lighter pair for relaxing at Fieldbase. Avoid jeans on project – they're too hot and slow to dry. Zip-off trousers that convert to shorts save packing space.",
        "lengths": "all"
      },
      {
        "item": "Shorts",
        "quantity": "2–3",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Must reach the knee for cultural sensitivity on community projects – quick-dry sports shorts with cargo pockets are ideal.",
        "lengths": "all"
      },
      {
        "item": "Socks (walking + normal)",
        "quantity": "3 x walking, 3–4 x normal",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Bring a mix of walking socks (for trek and long days on your feet) and normal cotton socks (cooler, for evenings).",
        "lengths": "all"
      },
      {
        "item": "Underwear",
        "quantity": "3–4",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Bring enough to last the Expedition, plus a spare set to leave at Fieldbase. Dark colours hide dirt better.",
        "lengths": "all"
      },
      {
        "item": "Bras",
        "quantity": "2–3",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Sports bras are generally found to be more comfortable for active days.",
        "lengths": "all"
      },
      {
        "item": "Hat (wide-brimmed)",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A wide brim protects your face and neck from sun and rain.",
        "lengths": "all"
      },
      {
        "item": "Lightweight waterproof jacket",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A lightweight waterproof jacket or poncho for wet weather – jackets are more practical, ponchos cover more of your kit but restrict movement.",
        "lengths": "all"
      },
      {
        "item": "Swimming costume / bikini",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Needed for washing in rivers/streams as well as any swimming. Board shorts or a costume with a T-shirt over the top may be more culturally appropriate on projects.",
        "lengths": "all"
      },
      {
        "item": "Buff",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A versatile piece of neck/head wear useful for sun and dust protection.",
        "lengths": "all"
      },
      {
        "item": "Warm hat",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "A warm hat for cold mornings and evenings during the cooler cycle.",
        "lengths": "all"
      },
      {
        "item": "Gloves",
        "quantity": "1",
        "category": "essential",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Warm gloves useful for cold mornings and evenings.",
        "lengths": "all"
      },
      {
        "item": "Other shoes (trainers / flip-flops)",
        "quantity": "1",
        "category": "recommended",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Comfortable alternatives to boots/sandals for relaxing at Fieldbase, e.g. trainers or flip-flops.",
        "lengths": "all"
      },
      {
        "item": "Set of clothes for Fieldbase / travelling",
        "quantity": "1–2",
        "category": "recommended",
        "subcategory": "clothing",
        "cycle": "all",
        "description": "Worth having one clean, presentable outfit for changeovers, community events, and travel days.",
        "lengths": "all"
      }
    ]
  }
};
