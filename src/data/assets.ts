import logo from "../../assets/logo.png";
import productMain from "../../assets/product.png";
import productSecond from "../../assets/product2.png";
import capsuleCoffee from "../../assets/capsule.coffee.png";
import campingMug from "../../assets/camping.mugcup.png";
import coffeePack from "../../assets/coffee pack.png";
import brazilia from "../../assets/brazilia_1kg4.png";
import colombia from "../../assets/colombia_1kg.png";
import ethiopia from "../../assets/ethiopia_1kg.png";
import espressoBlend from "../../assets/espresso_blend_1kg 1.png";
import colombia250g from "../../assets/colombia_250g3.png";
import espressoBlend250g from "../../assets/espresso_blend_250g2.png";
import samplePack3x50 from "../../assets/pack3x50g 3.png";
import aboutusTeaser from "../../assets/teaserimg.png";
import aboutusTeaserTop from "../../assets/imagetop.png";
import aboutusTeaserBottom from "../../assets/imagebotom.png";
import cartIcon from "../../assets/cart.svg";
import searchIcon from "../../assets/loup.svg";
import decafNatural250g from "../../assets/decaf_natural_250g.png";
import decafNatural1kg from "../../assets/decaf_natural_1kg .png";
import espressoBlend500g from "../../assets/espresso_blend_500g.png";
import singleOriginBrazilia250g from "../../assets/single_origin_brazilia_250g Background Removed.png";
import singleOriginEthiopia250g from "../../assets/single_origin_ethiopia_250g Background Removed.png";
import varietyPack3x250g from "../../assets/variety_pack_3x250g Background Removed.png";
import baristaJournal from "../../assets/Barista Journal.png";
import blendDecafAscent from "../../assets/Blendul „Decaf Ascent” (Swiss Water Process.png";
import peakMugDripBagsPackshot from "../../assets/Cană Emailată „The Peak” și Cutie Drip Bags (Packshot Merch).png";
import coldBrewKit from "../../assets/Cold Brew Kit.png";
import discoveryBox from "../../assets/Discovery Box.png";
import dripperCeramicApron from "../../assets/Dripper Ceramic Mat și Șorț Artisanal.png";
import mediumRoast from "../../assets/Medium Roast.png";
import microlotSummitSeries from "../../assets/Micro-Lotul „Summit Series”.png";
import packshotMerch from "../../assets/Packshot Merch.png";
import largeFormatBags from "../../assets/Pungi de Cafea în Formate Mari.png";
import groundCoffeeSet from "../../assets/Setul de Cafea Măcinată.png";
import travelCoffeeKit from "../../assets/Travel Coffee Kit.png";
import peakMugDripBagsAlt from "../../assets/xCană Emailată „The Peak” și Cutie Drip Bags.png";
import aboutStoryBandBg from "../../assets/about1.png";
import aboutHero2 from "../../assets/about2.jpg";
import aboutHero3 from "../../assets/about3.jpg";
import aboutHero4 from "../../assets/about4.jpg";
import aboutHero5 from "../../assets/about5.jpg";
import aboutMountainsSplit from "../../assets/1 2.png";

// about1.png = story band only, not this carousel
export const aboutHeroSlides = [
  { src: aboutHero2, alt: "Altitude 5000 — coffee and people" },
  { src: aboutHero3, alt: "Altitude 5000 — origins and beans" },
  { src: aboutHero4, alt: "Altitude 5000 — moments around coffee" },
  { src: aboutHero5, alt: "Altitude 5000 — peak to cup" },
] as const;

export { aboutMountainsSplit, aboutStoryBandBg };

export const brandAssets = {
  logo,
};

export const iconAssets = {
  cartIcon,
  searchIcon,
};

export const productAssets = {
  productMain,
  productSecond,
  capsuleCoffee,
  campingMug,
  coffeePack,
  brazilia,
  brazilia1kg: brazilia,
  colombia,
  colombia250g,
  ethiopia,
  espressoBlend,
  espressoBlend1kg: espressoBlend,
  espressoBlend250g,
  espressoBlend500g,
  samplePack3x50,
  aboutusTeaser,
  aboutusTeaserTop,
  aboutusTeaserBottom,
  decafNatural250g,
  decafNatural1kg,
  singleOriginBrazilia250g,
  singleOriginEthiopia250g,
  varietyPack3x250g,
  baristaJournal,
  blendDecafAscent,
  peakMugDripBagsPackshot,
  coldBrewKit,
  discoveryBox,
  dripperCeramicApron,
  mediumRoast,
  microlotSummitSeries,
  packshotMerch,
  largeFormatBags,
  groundCoffeeSet,
  travelCoffeeKit,
  peakMugDripBagsAlt,
};
