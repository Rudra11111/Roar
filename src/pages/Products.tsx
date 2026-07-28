import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Search, ChevronRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/roar/Layout";
import { PageHero } from "@/components/roar/PageHero";
import pDcp from "@/assets/Gemini_Generated_Image_figr79figr79figr.png";
import pwDcp from "@/assets/Wheeled DCP.png";
import pCo2 from "@/assets/CO2.png";
import pFoam from "@/assets/Foam.png";
import pCleanAgent from "@/assets/Clean Agent.png";
import pWetChem from "@/assets/Wet Chemical.png";
import pMounted from "@/assets/Mounted.png";
import pWater from "@/assets/Water.png";
import pValve from "@/assets/Valve.png";
import pCouplings from "@/assets/Couplings and Connection.png";
import pHoseCabin from "@/assets/Hose Cabinate.png";
import pHoseDrum from "@/assets/Hose Drum.png";
import pHose from "@/assets/Reels.png";
import pReels from "@/assets/Hose Equipments.png";
import pNozzles from "@/assets/Nozzles.png";
import pMonitors from "@/assets/Monitors.png";
import pHydrantAcc from "@/assets/Hydrant Accessories.png";
import pFireAlarm from "@/assets/Fire Alarm System.png";
import pSprinkler from "@/assets/Fire Sprinkler System.png";
import pSprinkFlex from "@/assets/Flex Sprink.png";
import pDryChem from "@/assets/Dry Chem.png";
import pAFFF from "@/assets/AFFF.png";
import pPump from "@/assets/Pump.png";
import pSiren from "@/assets/Siren.png";
import pSuppression from "@/assets/Fire Suppression System.png";
import pInfra from "@/assets/Fire Fighting Equipment & Infrastructure.png";
import pConsumables from "@/assets/Consumables and Accessories.png";
import pSupp from "@/assets/Supp.png";
import catIndustrialValves from "@/assets/cat-industrial-valves.jpg";
import catLiftingMaterials from "@/assets/cat-lifting-materials.jpg";
import catPpe from "@/assets/cat-ppe.jpg";
import catRoadSafetyTools from "@/assets/cat-road-safety-tools.jpg";
import catRoofingLifeline from "@/assets/cat-roofing-lifeline.jpg";
import catSignages from "@/assets/cat-signages.jpg";
import catSpillageKits from "@/assets/cat-spillage-kits.jpg";

import prodAutoglowLightSigns from "@/assets/prod-autoglow-light-signs.jpg";
import prodBallValve from "@/assets/prod-ball-valve.jpg";
import prodBarriers from "@/assets/prod-barriers.jpg";
import prodBodySuit from "@/assets/prod-body-suit.jpg";
import prodButterflyValve from "@/assets/prod-butterfly-valve.jpg";
import prodCautionSigns from "@/assets/prod-caution-signs.jpg";
import prodCheckValve from "@/assets/prod-check-valve.jpg";
import prodCone from "@/assets/prod-cone.jpg";
import prodConvexMirror from "@/assets/prod-convex-mirror.jpg";
import prodEarProtection from "@/assets/prod-ear-protection.jpg";
import prodExtinguisherBox from "@/assets/prod-extinguisher-box.jpg";
import prodEyeProtection from "@/assets/prod-eye-protection.jpg";
import prodFaceProtection from "@/assets/prod-face-protection.jpg";
import prodFallCable from "@/assets/prod-fall-cable.jpg";
import prodFallSafety from "@/assets/prod-fall-safety.jpg";
import prodFirProximitySuit from "@/assets/prod-fir-proximity-suit.jpg";
import prodFootProtection from "@/assets/prod-foot-protection.jpg";
import prodGateValve from "@/assets/prod-gate-valve.jpg";
import prodHandProtection from "@/assets/prod-hand-protection.jpg";
import prodHeadProtection from "@/assets/prod-head-protection.jpg";
import prodHoseBox from "@/assets/prod-hose-box.jpg";
import prodInformationSigns from "@/assets/prod-information-signs.jpg";
import prodMandatorySigns from "@/assets/prod-mandatory-signs.jpg";
import prodMirrorTrolley from "@/assets/prod-mirror-trolley.jpg";
import prodMobileFoamTrolley from "@/assets/prod-mobile-foam-trolley.jpg";
import prodPlugValve from "@/assets/prod-plug-valve.jpg";
import prodQManager from "@/assets/prod-q-manager.jpg";
import prodReflectiveJackets from "@/assets/prod-reflective-jackets.jpg";
import prodReflectiveTapes from "@/assets/prod-reflective-tapes.jpg";
import prodRegulatorySigns from "@/assets/prod-regulatory-signs.jpg";
import prodRoadStuds from "@/assets/prod-road-studs.jpg";
import prodScbaBox from "@/assets/prod-scba-box.jpg";
import prodSpeedBump from "@/assets/prod-speed-bump.jpg";
import prodSpringOst from "@/assets/prod-spring-ost.jpg";
import prodTrafficBatton from "@/assets/prod-traffic-batton.jpg";
import prodWaterBarrier from "@/assets/prod-water-barrier.jpg";
import prodWheelLock from "@/assets/prod-wheel-lock.jpg";
import prodWindSock from "@/assets/prod-wind-sock.jpg";
import prodChainSling from "@/assets/prod-chain-sling.jpg";
import prodChemSpillage from "@/assets/prod-chem-spillage.jpg";
import prodDShackles from "@/assets/prod-d-shackles.jpg";
import prodDigitalCrane from "@/assets/prod-digital-crane.jpg";
import prodElectricWinch from "@/assets/prod-electric-winch.jpg";
import prodForkLift from "@/assets/prod-fork-lift.jpg";
import prodHydraulicBottleJack from "@/assets/prod-hydraulic-bottle-jack.jpg";
import prodLeverHoist from "@/assets/prod-lever-hoist.jpg";
import prodLiftingClamp from "@/assets/prod-lifting-clamp.jpg";
import prodLiftingSling from "@/assets/prod-liftinng-sling.jpg";
import prodLoadSkates from "@/assets/prod-load-skates.jpg";
import prodMagLifter from "@/assets/prod-mag-lifter.jpg";
import prodOilSpillage from "@/assets/prod-oil-spillage.jpg";
import prodPalletJacket from "@/assets/prod-pallet-jacket.jpg";
import prodPalletStacker from "@/assets/prod-pallet-stacker.jpg";
import prodPortableGantry from "@/assets/prod-portable-gantry.jpg";
import prodSafetyCage from "@/assets/prod-safety-cage.jpg";
import prodSafetyHarness from "@/assets/prod-safety-harness.jpg";
import prodUniversalSpillage from "@/assets/prod-universal-spillage.jpg";
import prodWalkBehSalt from "@/assets/prod-walk-beh-salt.jpg";


import { cn } from "@/lib/utils";

interface Variant {
  name: string;
  specs: string;
}

interface Product {
  name: string;
  desc: string;
  img: string;
  variants: Variant[];
}

interface Subcategory {
  name: string;
  desc: string;
  products: Product[];
}

interface Category {
  name: string;
  desc: string;
  img: string;
  subcategories: Subcategory[];
}

const categoriesData: Category[] = [
  {
    name: "Fire Extinguishers",
    desc: "ABC, CO2, Foam, Water & Special Agents - certified portable protection for every hazard class.",
    img: pDcp,
    subcategories: [
      {
        name: "Dry Chemical Powder (DCP)",
        desc: "High performance ABC & BC powder extinguishers",
        products: [
          {
            name: "ABC Store Pressure Extinguisher",
            desc: "Dry Chemical Powder ABC type fire extinguisher (stored pressure).",
            img: pDcp,
            variants: [
              { name: "1kg ABC Extinguisher", specs: "Store Pressure" },
              { name: "2kg ABC Extinguisher", specs: "Store Pressure" },
              { name: "4kg ABC Extinguisher", specs: "Store Pressure" },
              { name: "6kg ABC Extinguisher", specs: "Store Pressure" },
              { name: "9kg ABC Extinguisher", specs: "Store Pressure" }
            ]
          },
          {
            name: "Wheeled ABC Extinguisher",
            desc: "High capacity wheeled ABC powder fire extinguisher for large areas.",
            img: pwDcp,
            variants: [
              { name: "25kg Wheeled ABC Extinguisher", specs: "Store Pressure" },
              { name: "50kg Wheeled ABC Extinguisher", specs: "Store Pressure" },
              { name: "75kg Wheeled ABC Extinguisher", specs: "Store Pressure" }
            ]
          },
          {
            name: "BC Store Pressure Extinguisher",
            desc: "Dry Chemical Powder BC type fire extinguisher (stored pressure).",
            img: pDcp,
            variants: [
              { name: "4kg BC Store Pressure", specs: "Store Pressure" },
              { name: "6kg BC Store Pressure", specs: "Store Pressure" },
              { name: "9kg BC Store Pressure", specs: "Store Pressure" },
              { name: "25kg BC Store Pressure", specs: "Store Pressure" }
            ]
          },
          {
            name: "BC Cartridge Type Extinguisher",
            desc: "Dry Chemical Powder BC type fire extinguisher (cartridge operated).",
            img: pDcp,
            variants: [
              { name: "6kg BC Cartridge Type", specs: "Cartridge Type" },
              { name: "9kg BC Cartridge Type", specs: "Cartridge Type" }
            ]
          },
          {
            name: "BC Trolley Mounted Extinguisher",
            desc: "High capacity wheeled BC powder fire extinguisher.",
            img: pwDcp,
            variants: [
              { name: "25kg BC Trolley Mounted", specs: "Trolley Mounted" },
              { name: "50kg BC Trolley Mounted", specs: "Trolley Mounted" },
              { name: "75kg BC Trolley Mounted", specs: "Trolley Mounted" }
            ]
          }
        ]
      },
      {
        name: "CO₂",
        desc: "Carbon dioxide gas extinguishers for clean electrical & liquid fires",
        products: [
          {
            name: "CO₂ Extinguisher",
            desc: "Carbon Dioxide portable gas extinguisher.",
            img: pCo2,
            variants: [
              { name: "2kg CO₂ Extinguisher", specs: "CO₂" },
              { name: "4.5kg CO₂ Extinguisher", specs: "CO₂" },
              { name: "6.5kg CO₂ Extinguisher", specs: "CO₂" },
              { name: "9kg CO₂ Extinguisher", specs: "CO₂" }
            ]
          },
          {
            name: "Wheeled CO₂ Extinguisher",
            desc: "High capacity wheeled CO2 gas fire extinguisher.",
            img: pCo2,
            variants: [
              { name: "22.5kg Wheeled CO₂ Extinguisher", specs: "Wheeled" }
            ]
          }
        ]
      },
      {
        name: "Foam",
        desc: "Mechanical foam extinguishers for Class A & B liquid fires",
        products: [
          {
            name: "Mechanical Foam Extinguisher",
            desc: "Mechanical foam fire extinguisher.",
            img: pFoam,
            variants: [
              { name: "9L Store Pressure Foam Extinguisher", specs: "Store Pressure" },
              { name: "9L Cartridge Type Foam Extinguisher", specs: "Cartridge Type" }
            ]
          },
          {
            name: "Trolley Mounted Foam Extinguisher",
            desc: "High capacity wheeled mechanical foam fire extinguisher.",
            img: pFoam,
            variants: [
              { name: "45L Trolley Mounted Foam Extinguisher", specs: "Trolley Mounted" }
            ]
          },
          {
            name: "Mobile Foam Unit",
            desc: "Complete mobile foam trolley unit with inductor and nozzle.",
            img: pFoam,
            variants: [
              { name: "Mobile Foam Unit", specs: "Mobile Unit" }
            ]
          }
        ]
      },
      {
        name: "Water Type",
        desc: "Clean pressurized water extinguishers for Class A fires",
        products: [
          {
            name: "Water Extinguisher",
            desc: "Water type fire extinguisher.",
            img: pWater,
            variants: [
              { name: "9L Store Pressure Water Extinguisher", specs: "Store Pressure" },
              { name: "9L Cartridge Type Water Extinguisher", specs: "Cartridge Type" }
            ]
          },
          {
            name: "Trolley Mounted Water Extinguisher",
            desc: "High capacity wheeled water fire extinguisher.",
            img: pWater,
            variants: [
              { name: "45L Trolley Mounted Water Extinguisher", specs: "Trolley Mounted" }
            ]
          }
        ]
      },
      {
        name: "Clean Agent",
        desc: "Clean chemical gas extinguishers leaving no residue",
        products: [
          {
            name: "Clean Agent Extinguisher",
            desc: "Halocarbon-based clean agent gas extinguisher.",
            img: pCleanAgent,
            variants: [
              { name: "2kg Clean Agent Extinguisher", specs: "Extinguisher" },
              { name: "4kg Clean Agent Extinguisher", specs: "Extinguisher" },
              { name: "6kg Clean Agent Extinguisher", specs: "Extinguisher" }
            ]
          }
        ]
      },
      {
        name: "Wet Chemical (K-Type)",
        desc: "Specialized kitchen wet chemical extinguishers for cooking oil fires",
        products: [
          {
            name: "Wet Chemical Extinguisher",
            desc: "Wet chemical kitchen fire extinguisher (Class K/F).",
            img: pWetChem,
            variants: [
              { name: "2L Wet Chemical Extinguisher", specs: "Extinguisher" },
              { name: "4L Wet Chemical Extinguisher", specs: "Extinguisher" },
              { name: "6L Wet Chemical Extinguisher", specs: "Extinguisher" },
              { name: "9L Wet Chemical Extinguisher", specs: "Extinguisher" }
            ]
          }
        ]
      },
      {
        name: "Modular / Automatic",
        desc: "Automatic ceiling-hung modular fire extinguishers",
        products: [
          {
            name: "Ceiling Mounted Modular Extinguisher",
            desc: "Automatic ceiling-suspended modular fire extinguisher.",
            img: pMounted,
            variants: [
              { name: "2kg Ceiling Mounted Modular Extinguisher", specs: "Ceiling Mounted" },
              { name: "5kg Ceiling Mounted Modular Extinguisher", specs: "Ceiling Mounted" },
              { name: "10kg Ceiling Mounted Modular Extinguisher", specs: "Ceiling Mounted" },
              { name: "15kg Ceiling Mounted Modular Extinguisher", specs: "Ceiling Mounted" }
            ]
          }
        ]
      }
    ]
  },
  {
    name: "Fire Hydrant Equipment",
    desc: "Valves, couplings, nozzles, and monitors to deliver high volume water flow.",
    img: pValve,
    subcategories: [
      {
        name: "Hydrant Valves",
        desc: "Landing and inlet valves for water connections",
        products: [
          {
            name: "Landing Valves",
            desc: "Single or double outlet landing valves.",
            img: pValve,
            variants: [
              { name: "Landing Valve", specs: "Valve" },
              { name: "Double Outlet Valve", specs: "Valve" }
            ]
          },
          {
            name: "Inlet Valves & Breechings",
            desc: "Inlet connection valves for fire brigade pumps.",
            img: pValve,
            variants: [
              { name: "2-Way Inlet Valve", specs: "Valve" },
              { name: "3-Way Inlet Breeching", specs: "Breeching" },
              { name: "4-Way Inlet Breeching", specs: "Breeching" }
            ]
          }
        ]
      },
      {
        name: "Couplings & Connections",
        desc: "Hose couplings and reducer adaptors",
        products: [
          {
            name: "Hose Couplings",
            desc: "Instantaneous pattern couplings for fast connections.",
            img: pCouplings,
            variants: [
              { name: "Male Coupling", specs: "Coupling" },
              { name: "Female Coupling", specs: "Coupling" }
            ]
          },
          {
            name: "Adaptors & Reducers",
            desc: "Interconnection adaptors and reducers.",
            img: pCouplings,
            variants: [
              { name: "Adaptor", specs: "Adaptor" },
              { name: "NRV Adaptor", specs: "Adaptor" },
              { name: "Sink Reducer", specs: "Reducer" }
            ]
          },
          {
            name: "Dividing Breeches",
            desc: "Hose line splitting and merging connections.",
            img: pCouplings,
            variants: [
              { name: "Dividing Breeches", specs: "Breeches" }
            ]
          }
        ]
      },
      {
        name: "Nozzles",
        desc: "Adjustable branch pipes and fog/spray nozzles",
        products: [
          {
            name: "Standard Nozzles",
            desc: "Standard branch pipe and triple purpose nozzles.",
            img: pNozzles,
            variants: [
              { name: "Branch Pipe Nozzle", specs: "Nozzle" },
              { name: "Triple Purpose Nozzle", specs: "Nozzle" },
              { name: "Water/Foam Nozzle", specs: "Nozzle" },
              { name: "Multi Purpose Nozzle", specs: "Nozzle" }
            ]
          },
          {
            name: "Specialty Nozzles",
            desc: "Revolving, fog, diffuser and water curtain nozzles.",
            img: pNozzles,
            variants: [
              { name: "Revolving Nozzle", specs: "Nozzle" },
              { name: "Fog Nozzle", specs: "Nozzle" },
              { name: "Diffuser Nozzle", specs: "Nozzle" },
              { name: "Water Curtain Nozzle", specs: "Nozzle" }
            ]
          }
        ]
      },
      {
        name: "Monitors",
        desc: "High volume fire monitors for large facilities",
        products: [
          {
            name: "Fire Monitors",
            desc: "High discharge water and foam fire monitors.",
            img: pMonitors,
            variants: [
              { name: "Water Monitor", specs: "Monitor" },
              { name: "Foam Monitor", specs: "Monitor" },
              { name: "Trolley Mounted Monitor", specs: "Monitor" }
            ]
          }
        ]
      }
    ]
  },
  {
    name: "Hose & Water Delivery Systems",
    desc: "Fire hoses, thermoplastic piping, and storage cabinets.",
    img: pReels,
    subcategories: [
      {
        name: "Fire Hoses",
        desc: "Layflat hoses and flexible pipe connections",
        products: [
          {
            name: "RRL & Thermoplastic Hoses",
            desc: "Reinforced rubber lined hoses and thermoplastic hose pipes.",
            img: pReels,
            variants: [
              { name: "RRL Hose Pipe", specs: "Hose" },
              { name: "Thermoplastic Hose", specs: "Hose" }
            ]
          },
          {
            name: "Flexible Sprinkler Hoses",
            desc: "Flexible stainless steel connections for sprinkler systems.",
            img: pReels,
            variants: [
              { name: "Flexible Sprinkler Hose", specs: "Hose" }
            ]
          }
        ]
      },
      {
        name: "Hose Reels",
        desc: "Wall mounted hose reel drums",
        products: [
          {
            name: "Hose Reel Drums",
            desc: "First-aid water hose reel drums.",
            img: pHoseDrum,
            variants: [
              { name: "Hose Reel Drum", specs: "Drum" }
            ]
          }
        ]
      },
      {
        name: "Storage Cabinets",
        desc: "Hose storage boxes and cabinets",
        products: [
          {
            name: "Fire Hose Cabinet",
            desc: "Metal storage cabinet for hoses and nozzles.",
            img: pHoseCabin,
            variants: [
              { name: "Fire Hose Cabinet", specs: "Cabinet" }
            ]
          }
        ]
      }
    ]
  },
  {
    name: "Sprinkler Systems",
    desc: "Automatic sprinkler heads and flexible system connections.",
    img: pSprinkler,
    subcategories: [
      {
        name: "Sprinkler Heads",
        desc: "Directional sprinkler head nozzles",
        products: [
          {
            name: "Sprinklers",
            desc: "Upright, pendant and sidewall sprinkler heads.",
            img: pSprinkler,
            variants: [
              { name: "Upright Sprinkler", specs: "Sprinkler" },
              { name: "Pendant Sprinkler", specs: "Sprinkler" },
              { name: "Side Wall Sprinkler", specs: "Sprinkler" }
            ]
          }
        ]
      },
      {
        name: "Connections",
        desc: "Sprinkler system hookups",
        products: [
          {
            name: "Flexible Connections",
            desc: "Flexible sprinkler installation hoses.",
            img: pSprinkFlex,
            variants: [
              { name: "Flexible Sprinkler Hose", specs: "Hose" }
            ]
          }
        ]
      }
    ]
  },
  {
    name: "Fire Extinguisher Agents",
    desc: "Refill chemical powders and foam concentrates.",
    img: pAFFF,
    subcategories: [
      {
        name: "Extinguishing Agents",
        desc: "Chemical compounds and foam refills",
        products: [
          {
            name: "Dry Chemical Powder",
            desc: "Refill ABC or BC dry powder chemical agent.",
            img: pDryChem,
            variants: [
              { name: "Dry Chemical Powder", specs: "Agent" }
            ]
          },
          {
            name: "Foam Compounds",
            desc: "Aqueous Film Forming Foam (AFFF) compound concentrates.",
            img: pAFFF,
            variants: [
              { name: "AFFF Foam Compound", specs: "Agent" },
              { name: "SAFE PRO AFFF Foam Compound", specs: "Compound" }
            ]
          }
        ]
      }
    ]
  },
  {
    name: "Fire Extinguisher Accessories",
    desc: "Wall brackets, stands, hoses, pins, handles, and spare parts.",
    img: pSuppression,
    subcategories: [
      {
        name: "Stands & Mounts",
        desc: "Supports for extinguishers and buckets",
        products: [
          {
            name: "Stands & Brackets",
            desc: "Wall mounting brackets, floor stands and fire bucket stands.",
            img: pSuppression,
            variants: [
              { name: "Mounting Brackets", specs: "Accessory" },
              { name: "Extinguisher Floor Stand", specs: "Stand" },
              { name: "Fire Bucket Stand", specs: "Stand" }
            ]
          }
        ]
      },
      {
        name: "Spare Parts",
        desc: "Critical spare parts for maintenance",
        products: [
          {
            name: "Extinguisher Spares",
            desc: "Replacement hoses, safety pins, handles, pipes, and valves.",
            img: pConsumables,
            variants: [
              { name: "Hoses", specs: "Accessory" },
              { name: "Safety Pins", specs: "Accessory" },
              { name: "Handles", specs: "Accessory" },
              { name: "Discharge Pipes", specs: "Accessory" },
              { name: "Pressure Components", specs: "Accessory" }
            ]
          }
        ]
      }
    ]
  },
  {
    name: "Hydrant Accessories",
    desc: "Standposts, control valves, caps, NRV plugs, and inductors.",
    img: pHydrantAcc,
    subcategories: [
      {
        name: "Hydrant Accessories",
        desc: "Hydrant posts, valve controls and connection caps",
        products: [
          {
            name: "Standposts & Valves",
            desc: "Hydrant stand posts and air release valves.",
            img: pHydrantAcc,
            variants: [
              { name: "Stand Post", specs: "Accessory" },
              { name: "Control Valve", specs: "Accessory" },
              { name: "Air Release Valve", specs: "Accessory" }
            ]
          },
          {
            name: "Hydrant Spares",
            desc: "Blank caps, NRV caps, lugs and discharge nozzles.",
            img: pHydrantAcc,
            variants: [
              { name: "Blank Cap", specs: "Accessory" },
              { name: "NRV Cap", specs: "Accessory" },
              { name: "Lugs", specs: "Accessory" },
              { name: "Discharge Nozzle", specs: "Accessory" }
            ]
          },
          {
            name: "Foam Inductors",
            desc: "Inline foam inductors for foam delivery lines.",
            img: pHydrantAcc,
            variants: [
              { name: "Foam Inductor", specs: "Inductor" }
            ]
          }
        ]
      }
    ]
  },
  {
    name: "Pumps & Control Equipment",
    desc: "Pressure pumps, automatic pump panels, and pressure gauges.",
    img: pPump,
    subcategories: [
      {
        name: "Fire Pumps",
        desc: "Heavy duty fire water pumps",
        products: [
          {
            name: "Fire Pressure Pumps",
            desc: "High capacity pressure pump units.",
            img: pPump,
            variants: [
              { name: "Fire Pressure Pump", specs: "Pump" }
            ]
          }
        ]
      },
      {
        name: "Pump Control Panels",
        desc: "Electrical control panels for fire pumps",
        products: [
          {
            name: "Control Panels",
            desc: "Pump control panel and system fire control panels.",
            img: pPump,
            variants: [
              { name: "Pump Control Panel", specs: "Panel" },
              { name: "Fire Control Panel", specs: "Panel" }
            ]
          }
        ]
      },
      {
        name: "Pump Accessories",
        desc: "Switches and gauges for water pressure lines",
        products: [
          {
            name: "Monitoring Devices",
            desc: "Pressure switches and pressure gauges.",
            img: pPump,
            variants: [
              { name: "Pressure Switch", specs: "Switch" },
              { name: "Pressure Gauge", specs: "Gauge" }
            ]
          }
        ]
      }
    ]
  },
  {
    name: "Fire Alarm System",
    desc: "Smoke/heat detectors, manual call points, sounders, and panels.",
    img: pFireAlarm,
    subcategories: [
      {
        name: "Fire Alarm Panels",
        desc: "Central alarm control panel systems",
        products: [
          {
            name: "Alarm Panels",
            desc: "Conventional or addressable fire alarm panels.",
            img: pFireAlarm,
            variants: [
              { name: "Conventional Fire Alarm Panel", specs: "Panel" },
              { name: "Addressable Fire Alarm Panel", specs: "Panel" }
            ]
          }
        ]
      },
      {
        name: "Detection Devices",
        desc: "Smoke, heat and optical detection units",
        products: [
          {
            name: "Fire Detectors",
            desc: "Smoke detectors, heat detectors, and response indicators.",
            img: pFireAlarm,
            variants: [
              { name: "Smoke Detector", specs: "Detector" },
              { name: "Heat Detector", specs: "Detector" },
              { name: "Response Indicator", specs: "Indicator" }
            ]
          }
        ]
      },
      {
        name: "Manual Activation",
        desc: "Manual alarm pull stations",
        products: [
          {
            name: "Manual Call Points",
            desc: "Manual Call Point (MCP) triggers.",
            img: pFireAlarm,
            variants: [
              { name: "ABS MCP (Manual Call Point)", specs: "MCP" },
              { name: "MS MCP", specs: "MCP" }
            ]
          }
        ]
      },
      {
        name: "Notification Devices",
        desc: "Audible hooters, visual strobes, and emergency lights",
        products: [
          {
            name: "Hooters & Sirens",
            desc: "ABS & MS hooters, flashing warning lights, bells, and sirens.",
            img: pSiren,
            variants: [
              { name: "ABS Hooter", specs: "Hooter" },
              { name: "MS Hooter", specs: "Hooter" },
              { name: "Hooter with Flasher", specs: "Hooter/Flasher" },
              { name: "MCP with Hooter", specs: "MCP/Hooter" },
              { name: "Siren", specs: "Siren" },
              { name: "Emergency Light", specs: "Light" },
              { name: "Fire Alarm Bell", specs: "Bell" }
            ]
          }
        ]
      }
    ]
  },
  {
    name: "Fire Suppression Systems",
    desc: "Clean agent gaseous flooding and kitchen wet chemical protection systems.",
    img: pSupp,
    subcategories: [
      {
        name: "Fire Suppression Systems",
        desc: "Specialized hazard area fire suppression",
        products: [
          {
            name: "Kitchen Suppression",
            desc: "Wet Chemical automatic suppression systems for cooking areas.",
            img: pSupp,
            variants: [
              { name: "Kitchen Wet Chemical Suppression System", specs: "System" }
            ]
          },
          {
            name: "Clean Agent Suppression",
            desc: "Clean gas flooding systems (SAFE PRO 1230 & FM-200).",
            img: pSupp,
            variants: [
              { name: "SAFE PRO 1230 System", specs: "System" },
              { name: "FM-200 (HFC-227ea) System", specs: "System" }
            ]
          },
          {
            name: "Gas Flooding Systems",
            desc: "CO2 total flooding systems for unmanned electrical spaces.",
            img: pSupp,
            variants: [
              { name: "CO₂ Flooding System", specs: "System" }
            ]
          }
        ]
      }
    ]
  },
  {
    "name": "Spillage Kits",
    "desc": "Spillage containment kits for various types of spills.",
    "img": catSpillageKits,
    "subcategories": [
      {
        "name": "Oil Spillage Kits",
        "desc": "Kits designed for oil spill containment.",
        "products": [
          { name: "Oil Type Spillage Kit", desc: "Complete oil spill response kit.", img: prodOilSpillage, variants: [{ name: "Oil Type Spillage Kit", specs: "Oil" }] }
        ]
      },
      {
        "name": "Chemical Spillage Kits",
        "desc": "Kits designed for chemical spill containment.",
        "products": [
          { name: "Chemical Type Spillage Kit", desc: "Complete chemical spill response kit.", img: prodChemSpillage, variants: [{ name: "Chemical Type Spillage Kit", specs: "Chemical" }] }
        ]
      },
      {
        "name": "Universal Spillage Kits",
        "desc": "Versatile kits for all types of spills.",
        "products": [
          { name: "Universal Type Spillage Kit", desc: "Complete universal spill response kit.", img: prodUniversalSpillage, variants: [{ name: "Universal Type Spillage Kit", specs: "Universal" }] }
        ]
      }
    ]
  },
  {
    "name": "Road Safety Tools",
    "desc": "Safety equipment for traffic control and road safety.",
    "img": catRoadSafetyTools,
    "subcategories": [
      {
        "name": "Traffic Management",
        "desc": "Cones, barriers, and reflective safety gear.",
        "products": [
          { name: "Q Manager", desc: "Queue management system.", img: prodQManager, variants: [{ name: "Q Manager", specs: "Traffic Control" }] },
          { name: "Traffic Cone", desc: "High visibility cone.", img: prodCone, variants: [{ name: "Traffic Cone", specs: "Traffic Control" }] },
          { name: "Spring Post", desc: "Flexible spring post.", img: prodSpringOst, variants: [{ name: "Spring Post", specs: "Traffic Control" }] }
        ]
      },
      {
        "name": "Mirrors & Inspection",
        "desc": "Mirrors for road and vehicle safety.",
        "products": [
          { name: "Convex Mirror", desc: "Blind spot convex mirror.", img: prodConvexMirror, variants: [{ name: "Convex Mirror", specs: "Visibility" }] },
          { name: "Trolley Search Mirror", desc: "Under-vehicle search mirror.", img: prodMirrorTrolley, variants: [{ name: "Trolley Search Mirror", specs: "Inspection" }] }
        ]
      },
      {
        "name": "Speed & Vehicle Safety",
        "desc": "Equipment for speed control and vehicle security.",
        "products": [
          { name: "Speed Bump", desc: "Traffic speed bump.", img: prodSpeedBump, variants: [{ name: "Speed Bump", specs: "Traffic Control" }] },
          { name: "Wheel Chock", desc: "Vehicle wheel chock.", img: "", variants: [{ name: "Wheel Chock", specs: "Vehicle Safety" }] },
          { name: "Wheel Lock", desc: "Vehicle wheel lock.", img: prodWheelLock, variants: [{ name: "Wheel Lock", specs: "Vehicle Safety" }] }
        ]
      },
      {
        "name": "Barriers & Guidance",
        "desc": "Roadway barriers and guidance systems.",
        "products": [
          { name: "Barriers", desc: "Expandable barriers.", img: prodBarriers, variants: [{ name: "Barriers", specs: "Traffic Control" }] },
          { name: "Water Barriers", desc: "Water-filled road barriers.", img: prodWaterBarrier, variants: [{ name: "Water Barriers", specs: "Traffic Control" }] },
          { name: "Road Studs", desc: "Reflective road studs.", img: prodRoadStuds, variants: [{ name: "Road Studs", specs: "Visibility" }] }
        ]
      },
      {
        "name": "Visibility & Wearables",
        "desc": "Reflective gear and safety lights.",
        "products": [
          { name: "Traffic Baton Light", desc: "LED traffic baton.", img: prodTrafficBatton, variants: [{ name: "Traffic Baton Light", specs: "Lighting" }] },
          { name: "Wind Sock", desc: "Wind direction indicator.", img: prodWindSock, variants: [{ name: "Wind Sock", specs: "Wind Direction" }] },
          { name: "Reflective Tapes", desc: "High visibility tapes.", img: prodReflectiveTapes, variants: [{ name: "Reflective Tapes", specs: "Visibility" }] },
          { name: "Reflective Jackets", desc: "Safety reflective jackets.", img: prodReflectiveJackets, variants: [{ name: "Reflective Jackets", specs: "Safety Gear" }] }
        ]
      }
    ]
  },
  {
    "name": "Industrial Valves",
    "desc": "Industrial grade valves for various applications.",
    "img": catIndustrialValves,
    "subcategories": [
      {
        "name": "Gate Valves",
        "desc": "Industrial gate valves.",
        "products": [{ name: "Gate Valve", desc: "Standard gate valve.", img: prodGateValve, variants: [{ name: "Gate Valve", specs: "Valve" }] }]
      },
      {
        "name": "Butterfly Valves",
        "desc": "Industrial butterfly valves.",
        "products": [{ name: "Butterfly Valve", desc: "Standard butterfly valve.", img: prodButterflyValve, variants: [{ name: "Butterfly Valve", specs: "Valve" }] }]
      },
      {
        "name": "Plug Valves",
        "desc": "Industrial plug valves.",
        "products": [{ name: "Plug Valve", desc: "Standard plug valve.", img: prodPlugValve, variants: [{ name: "Plug Valve", specs: "Valve" }] }]
      },
      {
        "name": "Ball Valves",
        "desc": "Industrial ball valves.",
        "products": [{ name: "Ball Valve", desc: "Standard ball valve.", img: prodBallValve, variants: [{ name: "Ball Valve", specs: "Valve" }] }]
      },
      {
        "name": "Check Valves",
        "desc": "Industrial check valves.",
        "products": [{ name: "Check Valve", desc: "Standard check valve.", img: prodCheckValve, variants: [{ name: "Check Valve", specs: "Valve" }] }]
      }
    ]
  },
  {
    "name": "Personal Protective Equipments",
    "desc": "Comprehensive safety gear for personal protection.",
    "img": catPpe,
    "subcategories": [
      {
        "name": "Head & Face Protection",
        "desc": "Helmets, face shields, and inhalers.",
        "products": [
          { name: "Head Protection", desc: "Safety helmets (IS: 2925).", img: prodHeadProtection, variants: [{ name: "Head Protection", specs: "IS: 2925" }] },
          { name: "Face Protection / Inhalers", desc: "Face shields and masks (IS: 8521).", img: prodFaceProtection, variants: [{ name: "Face Protection", specs: "IS: 8521" }] }
        ]
      },
      {
        "name": "Eye & Ear Protection",
        "desc": "Safety goggles and earmuffs.",
        "products": [
          { name: "Eye Protection", desc: "Safety goggles (IS: 5983).", img: prodEyeProtection, variants: [{ name: "Eye Protection", specs: "IS: 5983" }] },
          { name: "Ear Protection", desc: "Ear muffs and plugs (IS: 9167).", img: prodEarProtection, variants: [{ name: "Ear Protection", specs: "IS: 9167" }] }
        ]
      },
      {
        "name": "Hand & Foot Protection",
        "desc": "Safety gloves and shoes.",
        products: [
          { name: "Hand Protection", desc: "Safety gloves (IS: 4470/2573).", img: prodHandProtection, variants: [{ name: "Hand Protection", specs: "IS: 4470/2573" }] },
          { name: "Foot Protection", desc: "Safety boots (IS: 15298).", img: prodFootProtection, variants: [{ name: "Foot Protection", specs: "IS: 15298" }] }
        ]
      },
      {
        "name": "Body & Fall Protection",
        "desc": "Safety suits and fall harnesses.",
        products: [
          { name: "Body Suit", desc: "Protective body suits (IS: 15748).", img: prodBodySuit, variants: [{ name: "Body Suit", specs: "IS: 15748" }] },
          { name: "Fire Proximity Suit", desc: "High heat proximity suit (IS-2745).", img: prodFirProximitySuit, variants: [{ name: "Fire Proximity Suit", specs: "IS-2745" }] },
          { name: "Fall Protection", desc: "Safety harnesses (IS: 3521).", img: prodFallSafety, variants: [{ name: "Fall Protection", specs: "IS: 3521" }] }
        ]
      }
    ]
  },
  {
    "name": "Lifting Materials",
    "desc": "Heavy lifting equipment and accessories.",
    "img": catLiftingMaterials,
    "subcategories": [
      {
        "name": "Hoists & Stackers",
        "desc": "Lever hoists and pallet stackers.",
        "products": [
          { name: "Lever Hoist", desc: "Manual lever hoist.", img: prodLeverHoist, variants: [{ name: "Lever Hoist", specs: "Lifting" }] },
          { name: "Pallet Stacker", desc: "Material pallet stacker.", img: prodPalletStacker, variants: [{ name: "Pallet Stacker", specs: "Lifting" }] }
        ]
      },
      {
        "name": "Cranes & Winches",
        "desc": "Gantry cranes and electric winches.",
        "products": [
          { name: "Portable Gantry Crane", desc: "Movable gantry crane.", img: prodPortableGantry, variants: [{ name: "Portable Gantry Crane", specs: "Lifting" }] },
          { name: "Electric Winch", desc: "Powered lifting winch.", img: prodElectricWinch, variants: [{ name: "Electric Winch", specs: "Lifting" }] },
          { name: "Digital Crane", desc: "Digital crane scale.", img: prodDigitalCrane, variants: [{ name: "Digital Crane", specs: "Equipment" }] }
        ]
      },
      {
        "name": "Jacks & Slings",
        "desc": "Bottle jacks, lifting beams, and slings.",
        "products": [
          { name: "Hydraulic Bottle Jacks", desc: "Hydraulic lifting jack.", img: prodHydraulicBottleJack, variants: [{ name: "Hydraulic Bottle Jacks", specs: "Lifting" }] },
          { name: "Chain Sling", desc: "Heavy duty chain sling.", img: prodChainSling, variants: [{ name: "Chain Sling", specs: "Lifting" }] },
          { name: "Lifting Slings", desc: "Fabric lifting slings.", img: prodLiftingSling, variants: [{ name: "Lifting Slings", specs: "Lifting" }] },
          { name: "Lifting Beam", desc: "Spreader lifting beam.", img: "", variants: [{ name: "Lifting Beam", specs: "Lifting" }] },
          { name: "Magnetic Lifter", desc: "Magnetic lifting tool.", img: prodMagLifter, variants: [{ name: "Magnetic Lifter", specs: "Lifting" }] }
        ]
      },
      {
        "name": "Trolleys & Platforms",
        "desc": "Pallet jacks, load skates, and forklift platforms.",
        "products": [
          { name: "Manual Pallet Jack", desc: "Hand pallet truck.", img: prodPalletJacket, variants: [{ name: "Manual Pallet Jack", specs: "Lifting" }] },
          { name: "Forklift Platform", desc: "Platform for forklifts.", img: prodForkLift, variants: [{ name: "Forklift Platform", specs: "Platform" }] },
          { name: "Load Skates", desc: "Heavy machine load skates.", img: prodLoadSkates, variants: [{ name: "Load Skates", specs: "Lifting" }] },
          { name: "Beam Trolley", desc: "I-beam trolley.", img: "", variants: [{ name: "Beam Trolley", specs: "Lifting" }] }
        ]
      },
      {
        "name": "Safety & Accessories",
        "desc": "Harnesses, cages, and shackles.",
        "products": [
          { name: "Storage Rack", desc: "Material storage rack.", img: "", variants: [{ name: "Storage Rack", specs: "Storage" }] },
          { name: "Safety Harness", desc: "Lifting safety harness.", img: prodSafetyHarness, variants: [{ name: "Safety Harness", specs: "Safety" }] },
          { name: "Safety Cage", desc: "Personnel safety cage.", img: prodSafetyCage, variants: [{ name: "Safety Cage", specs: "Safety" }] },
          { name: "Lifting Clamps", desc: "Plate lifting clamps.", img: prodLiftingClamp, variants: [{ name: "Lifting Clamps", specs: "Lifting" }] },
          { name: "D Shackles", desc: "Heavy duty shackles.", img: prodDShackles, variants: [{ name: "D Shackles", specs: "Accessory" }] },
          { name: "Self Dumping Hopper", desc: "Industrial dumping hopper.", img: "", variants: [{ name: "Self Dumping Hopper", specs: "Equipment" }] },
          { name: "Walk Behind Salt", desc: "Salt spreader.", img: prodWalkBehSalt, variants: [{ name: "Walk Behind Salt", specs: "Equipment" }] }
        ]
      }
    ]
  },
  {
    "name": "Roofing Lifeline",
    "desc": "Safety systems for roofing work.",
    "img": catRoofingLifeline,
    "subcategories": [
      {
        "name": "Cables",
        "desc": "Stainless and galvanised steel cables.",
        "products": [
          { name: "Stainless Steel Cable", desc: "Grade 316 cable.", img: prodFallCable, variants: [{ name: "Stainless Steel Cable (Grade 316)", specs: "Cable" }] },
          { name: "Galvanised Steel Cable", desc: "GI cable.", img: prodFallCable, variants: [{ name: "Galvanised Steel Cable (GI)", specs: "Cable" }] }
        ]
      },
      {
        "name": "Clamps",
        "desc": "Standing seam and Klip-Lok clamps.",
        "products": [
          { name: "Standing Seam Clamps", desc: "Roofing seam clamp.", img: "", variants: [{ name: "Standing Seam Clamps", specs: "Clamp" }] },
          { name: "Klip-Lok Clamps", desc: "Klip-Lok clamp.", img: "", variants: [{ name: "Klip-Lok Clamps", specs: "Clamp" }] }
        ]
      },
      {
        "name": "Harnesses",
        "desc": "Roofing safety harnesses.",
        "products": [
          { name: "Harness", desc: "Safety harness for roofing.", img: "", variants: [{ name: "Harness", specs: "Safety" }] }
        ]
      }
    ]
  },
  {
    "name": "ROAR Products",
    "desc": "Exclusive fire safety boxes and trolleys by ROAR.",
    "img": prodHoseBox,
    "subcategories": [
      {
        "name": "FRP Hose Boxes",
        "desc": "Single and double door FRP hose boxes.",
        "products": [
          { name: "FRP Single Door Hose Box", desc: "Single door storage box (IS: 13364).", img: prodHoseBox, variants: [{ name: "FRP Single Door Hose Box", specs: "IS: 13364" }] },
          { name: "FRP Double Door Hose Box", desc: "Double door storage box (IS: 13364).", img: prodHoseBox, variants: [{ name: "FRP Double Door Hose Box", specs: "IS: 13364" }] }
        ]
      },
      {
        "name": "Extinguisher & SCBA Boxes",
        "desc": "Storage for extinguishers and SCBA sets.",
        "products": [
          { name: "FRP Extinguisher Box", desc: "Extinguisher storage (IS: 13364).", img: prodExtinguisherBox, variants: [{ name: "FRP Extinguisher Box", specs: "IS: 13364" }] },
          { name: "FRP SCBA Box", desc: "Storage for SCBA sets.", img: prodScbaBox, variants: [{ name: "FRP SCBA Box", specs: "Storage" }] }
        ]
      },
      {
        "name": "Mobile Units",
        "desc": "Mobile foam trolleys.",
        "products": [
          { name: "FRP Mobile Foam Trolley", desc: "Mobile unit for foam distribution.", img: prodMobileFoamTrolley, variants: [{ name: "FRP Mobile Foam Trolley", specs: "Trolley" }] }
        ]
      }
    ]
  },
  {
    "name": "Signages",
    "desc": "Safety and emergency signages.",
    "img": catSignages,
    "subcategories": [
      {
        "name": "Regulatory & Mandatory",
        "desc": "Compliance and mandatory rule signs.",
        "products": [
          { name: "Regulatory Signages", desc: "Signs for rules and regulations.", img: prodRegulatorySigns, variants: [{ name: "Regulatory Signages", specs: "Sign" }] },
          { name: "Mandatory Signages", desc: "Mandatory action signs.", img: prodMandatorySigns, variants: [{ name: "Mandatory Signages", specs: "Sign" }] }
        ]
      },
      {
        "name": "Information & Caution",
        "desc": "Informational and hazard caution signs.",
        "products": [
          { name: "Information Signages", desc: "Helpful info signs.", img: prodInformationSigns, variants: [{ name: "Information Signages", specs: "Sign" }] },
          { name: "Caution Signages", desc: "Warning and hazard signs.", img: prodCautionSigns, variants: [{ name: "Caution Signages", specs: "Sign" }] }
        ]
      },
      {
        "name": "Autoglow & Emergency",
        "desc": "Glow-in-the-dark and emergency lighting.",
        "products": [
          { name: "Autoglow Signages", desc: "Phosphorescent safety signs.", img: prodAutoglowLightSigns, variants: [{ name: "Autoglow Signages", specs: "Sign" }] },
          { name: "Emergency Exit Light", desc: "Illuminated exit signs.", img: prodAutoglowLightSigns, variants: [{ name: "Emergency Exit Light", specs: "Light" }] }
        ]
      }
    ]
  }
];

// Flat products array for search feature
const flatProducts = categoriesData.flatMap((cat) =>
  cat.subcategories.flatMap((sub) =>
    sub.products.map((prod) => ({
      ...prod,
      catName: cat.name,
      subName: sub.name
    }))
  )
);

const Products = () => {
  const [selectedCat, setSelectedCat] = useState<Category | null>(null);
  const [selectedSub, setSelectedSub] = useState<Subcategory | null>(null);
  const [selectedProd, setSelectedProd] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleBackToCategories = () => {
    setSelectedCat(null);
    setSelectedSub(null);
    setSelectedProd(null);
  };

  const handleBackToSubcategories = () => {
    setSelectedSub(null);
    setSelectedProd(null);
  };

  const handleBackToProducts = () => {
    setSelectedProd(null);
  };

  // Global search filtering
  const matchingProducts = searchQuery
    ? flatProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.variants.some((v) => v.name.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  return (
    <Layout>
      <PageHero
        eyebrow="Our Products"
        title="Complete Fire"
        highlight="Safety Equipment"
        subtitle="Certified equipment for every type of space and requirement."
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Products" }]}
      />

      {/* Filter / Search / Breadcrumbs bar */}
      <div className="sticky top-[72px] z-30 border-y border-border bg-surface-elevated/95 backdrop-blur-md">
        <div className="container-roar flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
          {/* Breadcrumbs Navigation */}
          <div className="flex items-center flex-wrap gap-2 text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
            <button
              onClick={handleBackToCategories}
              className={cn(
                "hover:text-primary transition-colors",
                !selectedCat && "text-foreground font-semibold"
              )}
            >
              All Categories
            </button>
            {selectedCat && (
              <>
                <ChevronRight className="h-3 w-3 text-border shrink-0" />
                <button
                  onClick={handleBackToSubcategories}
                  className={cn(
                    "hover:text-primary transition-colors",
                    !selectedSub && "text-foreground font-semibold"
                  )}
                >
                  {selectedCat.name}
                </button>
              </>
            )}
            {selectedSub && (
              <>
                <ChevronRight className="h-3 w-3 text-border shrink-0" />
                <button
                  onClick={handleBackToProducts}
                  className={cn(
                    "hover:text-primary transition-colors",
                    !selectedProd && "text-foreground font-semibold"
                  )}
                >
                  {selectedSub.name}
                </button>
              </>
            )}
            {selectedProd && (
              <>
                <ChevronRight className="h-3 w-3 text-border shrink-0" />
                <span className="text-foreground font-semibold">{selectedProd.name}</span>
              </>
            )}
          </div>
          
          {/* Search Input */}
          <div className="relative shrink-0 md:w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-sm border border-border bg-background py-2 pl-9 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary"
            />
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <section className="bg-background py-16 min-h-[50vh]">
        <div className="container-roar">
          <AnimatePresence mode="wait">
            {searchQuery ? (
              /* --- GLOBAL SEARCH VIEW --- */
              <motion.div
                key="search"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8 flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-foreground">
                    Search Results for "{searchQuery}"
                  </h2>
                  <button
                    onClick={() => setSearchQuery("")}
                    className="text-xs uppercase tracking-wider text-primary hover:underline"
                  >
                    Clear Search
                  </button>
                </div>
                {matchingProducts.length === 0 ? (
                  <div className="text-center py-20 text-muted-foreground">
                    No products matching your search query were found.
                  </div>
                ) : (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {matchingProducts.map((p) => (
                      <article
                        key={p.name}
                        className="group overflow-hidden rounded-lg border border-border bg-surface-elevated transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-red"
                      >
                        {p.img ? (
                          <div className="relative h-[220px] overflow-hidden">
                            <img
                              src={p.img}
                              alt={p.name}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <span className="absolute left-4 top-4 rounded-sm bg-primary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary-foreground">
                              {p.catName}
                            </span>
                            <div className="absolute inset-0 bg-primary/0 transition-colors duration-300 group-hover:bg-primary/10" />
                          </div>
                        ) : (
                          <div className="relative h-[220px] bg-muted/20 flex items-center justify-center">
                            <span className="absolute left-4 top-4 rounded-sm bg-primary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary-foreground">
                              {p.catName}
                            </span>
                            <span className="text-muted-foreground text-xs uppercase tracking-wider">No Image Available</span>
                          </div>
                        )}
                        <div className="p-6">
                          <h3 className="text-lg font-semibold text-foreground">{p.name}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                          <div className="mt-5 flex gap-3">
                            <Link
                              to="/contact"
                              className="flex-1 flex items-center justify-center gap-2 rounded-sm bg-primary py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-button"
                            >
                              Get Quote <ArrowRight className="h-4 w-4" />
                            </Link>
                            <button
                              onClick={() => {
                                // Find parent category and subcategory to navigate there
                                const pCat = categoriesData.find(c => c.name === p.catName);
                                const pSub = pCat?.subcategories.find(s => s.name === p.subName);
                                if (pCat && pSub) {
                                  setSelectedCat(pCat);
                                  setSelectedSub(pSub);
                                  setSelectedProd(p);
                                  setSearchQuery("");
                                }
                              }}
                              className="px-4 rounded-sm border border-border text-xs font-semibold uppercase tracking-wider text-foreground hover:bg-muted transition-colors"
                            >
                              Details
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </motion.div>
            ) : !selectedCat ? (
              /* --- LEVEL 1: CATEGORIES VIEW --- */
              <motion.div
                key="categories"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {categoriesData.map((cat) => (
                  <article
                    key={cat.name}
                    onClick={() => setSelectedCat(cat)}
                    className="group cursor-pointer overflow-hidden rounded-lg border border-border bg-surface-elevated transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-red"
                  >
                    <div className="relative h-[200px] overflow-hidden">
                      <img
                        src={cat.img}
                        alt={cat.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface-darker/90 via-surface-darker/40 to-transparent" />
                      <span className="absolute bottom-4 left-4 font-display text-2xl uppercase text-foreground group-hover:text-primary transition-colors">
                        {cat.name}
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="text-sm leading-relaxed text-muted-foreground">{cat.desc}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-primary">
                        View Subcategories <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </article>
                ))}
              </motion.div>
            ) : !selectedSub ? (
              /* --- LEVEL 2: SUBCATEGORIES VIEW --- */
              <motion.div
                key="subcategories"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8 flex items-center gap-4">
                  <button
                    onClick={handleBackToCategories}
                    className="flex items-center gap-2 rounded-sm border border-border bg-transparent px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:border-primary hover:text-foreground transition-all"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                  <h2 className="text-xl font-bold uppercase tracking-wider text-foreground">
                    {selectedCat.name} Subcategories
                  </h2>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  {selectedCat.subcategories.map((sub) => (
                    <div
                      key={sub.name}
                      onClick={() => setSelectedSub(sub)}
                      className="group cursor-pointer rounded-lg border border-border bg-surface-elevated p-8 transition-all duration-300 hover:border-primary/40 hover:shadow-red relative overflow-hidden"
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-primary transition-colors" />
                      <h3 className="text-lg font-bold uppercase tracking-wide text-foreground group-hover:text-primary transition-colors">
                        {sub.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {sub.desc}
                      </p>
                      <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-primary">
                        View Products <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : !selectedProd ? (
              /* --- LEVEL 3: MAIN PRODUCTS VIEW --- */
              <motion.div
                key="products"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8 flex items-center gap-4">
                  <button
                    onClick={handleBackToSubcategories}
                    className="flex items-center gap-2 rounded-sm border border-border bg-transparent px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:border-primary hover:text-foreground transition-all"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                  <h2 className="text-xl font-bold uppercase tracking-wider text-foreground">
                    {selectedSub.name}
                  </h2>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {selectedSub.products.map((prod) => (
                    <article
                      key={prod.name}
                      className="group overflow-hidden rounded-lg border border-border bg-surface-elevated transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-red"
                    >
                      {prod.img ? (
                        <div className="relative h-[220px] overflow-hidden">
                          <img
                            src={prod.img}
                            alt={prod.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-primary/0 transition-colors duration-300 group-hover:bg-primary/10" />
                        </div>
                      ) : (
                        <div className="relative h-[220px] bg-muted/20 flex items-center justify-center">
                          <span className="text-muted-foreground text-xs uppercase tracking-wider">No Image Available</span>
                        </div>
                      )}
                      <div className="p-6">
                        <h3 className="text-lg font-semibold text-foreground">{prod.name}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{prod.desc}</p>
                        <div className="mt-5 flex flex-col gap-2">
                          <Link
                            to="/contact"
                            className="flex w-full items-center justify-center gap-2 rounded-sm bg-primary py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-button"
                          >
                            Get Quote <ArrowRight className="h-4 w-4" />
                          </Link>
                          <button
                            onClick={() => setSelectedProd(prod)}
                            className="flex w-full items-center justify-center gap-2 rounded-sm border border-border bg-transparent py-2.5 text-xs font-semibold uppercase tracking-wider text-foreground hover:bg-muted transition-colors"
                          >
                            View Sizes & Specs
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </motion.div>
            ) : (
              /* --- LEVEL 4: VARIANT / SIZE SELECTION VIEW --- */
              <motion.div
                key="variants"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="max-w-3xl mx-auto"
              >
                <div className="mb-8 flex items-center gap-4">
                  <button
                    onClick={handleBackToProducts}
                    className="flex items-center gap-2 rounded-sm border border-border bg-transparent px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:border-primary hover:text-foreground transition-all"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Back
                  </button>
                  <h2 className="text-xl font-bold uppercase tracking-wider text-foreground">
                    {selectedProd.name} Sizes & Variants
                  </h2>
                </div>

                <div className="rounded-lg border border-border bg-surface-elevated p-8 mb-8">
                  <h3 className="text-lg font-bold text-foreground mb-2">{selectedProd.name}</h3>
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                    {selectedProd.desc}
                  </p>
                  
                  {/* Detailed Specs Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Variant / Size / Type
                          </th>
                          <th className="py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Specifications
                          </th>
                          <th className="py-4 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedProd.variants.map((v, idx) => (
                          <tr key={idx} className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                            <td className="py-4 text-sm font-medium text-foreground">
                              {v.name}
                            </td>
                            <td className="py-4 text-sm text-muted-foreground">
                              {v.specs}
                            </td>
                            <td className="py-4 text-right">
                              <Link
                                to="/contact"
                                className="inline-flex items-center gap-1.5 rounded-sm border border-primary/40 hover:border-primary bg-transparent px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                              >
                                Inquire
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs text-muted-foreground">
                  <span>Category: {selectedCat.name}</span>
                  <span>Subcategory: {selectedSub.name}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
