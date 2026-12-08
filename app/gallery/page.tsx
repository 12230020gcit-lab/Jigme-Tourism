import Image from "next/image";
import { GalleryViewer } from "@/components/gallery-viewer";
import { imageUrl } from "@/lib/image-url";
export const metadata = { title: "Bhutan photo gallery", description: "Explore Bhutan's dzongs, monasteries, festivals, landscapes and people." };
const source = [
  ["paro-taktsang.jpg", "Paro Taktsang, Tiger's Nest", "Monasteries"],
  ["tashichho-dzong.jpg", "Tashichho Dzong, Thimphu", "Dzongs"],
  ["punakha-dzong.jpg", "Punakha Dzong", "Dzongs"],
  ["phobjikha-valley.jpg", "Phobjikha Valley", "Adventure"],
  ["bhutanese-mask-dance.jpg", "Traditional Bhutanese Cham dance", "Festivals"],
  ["buddha-dordenma.webp", "Buddha Dordenma, Thimphu", "Culture"],
  ["paro-taktsang.jpg", "Tiger's Nest in the Paro mountains", "Adventure"],
  ["bhutanese-mask-dance.jpg", "Bhutanese festival mask dance", "Culture"],
  ["tashichho-dzong.jpg", "Bhutanese dzong architecture", "Dzongs"],
  ["punakha-dzong.jpg", "Traditional Bhutanese architecture", "Monasteries"],
  ["phobjikha-valley.jpg", "A quiet Bhutanese valley", "Adventure"],
  ["buddha-dordenma.webp", "Buddhist heritage in Bhutan", "Culture"],
  ["bhutanese-archery.jpg", "Traditional Bhutanese archery", "Culture"],
  ["bumthang-jakar-dzong.jpg", "Jakar Dzong, Bumthang", "Dzongs"],
  ["trongsa-dzong.jpg", "Trongsa Dzong", "Dzongs"],
].map(([file,title,category],index)=>({id:`bhutan-${index}`,title,category,src:`/images/bhutan/${file}`}));
const credits = [
  ["Paro Taktsang, Bhutan (edited).jpg", "Nina R from Africa; derivative by UnpetitproleX", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Paro_Taktsang,_Bhutan_(edited).jpg"],
  ["Tashichho Dzong, Bhutan 01.jpg", "Bernard Gagnon", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tashichho_Dzong,_Bhutan_01.jpg"],
  ["Punakha Dzong, Bhutan 01.jpg", "Bernard Gagnon", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Punakha_Dzong,_Bhutan_01.jpg"],
  ["Phobjikha valley.jpg", "Kheng Singye Dorji (KSD)", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Phobjikha_valley.jpg"],
  ["Masked Buddhist Dance.jpg", "Sabine Blankevoort", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Masked_Buddhist_Dance.jpg"],
  ["Dordenma Buddha Statue.webp", "Adityaroy007", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Dordenma_Buddha_Statue.webp"],
  ["Archery in Bhutan.jpg", "Footlooseinme", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Archery_in_Bhutan.jpg"],
  ["Jakar Dzong, Bumthang.jpg", "Christopher J. Fynn", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Jakar_Dzong,_Bumthang.jpg"],
  ["Trongsa Dzong.jpg", "WindHorse", "CC BY-SA 1.0", "https://commons.wikimedia.org/wiki/File:Trongsa_Dzong.jpg"],
];
export default function Gallery() {
 return <main className="gallery-page"><section className="gallery-page-hero"><Image src={imageUrl("/images/bhutan/bhutanese-mask-dance.jpg",1800)} alt="Bhutanese dancers performing in traditional festival dress" fill priority sizes="100vw"/><div className="gallery-page-hero-shade"/><div className="gallery-page-hero-copy"><p className="gallery-page-eyebrow">BHUTAN IN PICTURES</p><h1>Explore the gallery</h1><p>Discover Bhutan through its dzongs, monasteries, festivals, landscapes and people. Select any photograph to view it in detail.</p></div></section><section className="inner-content gallery-page-content"><GalleryViewer photos={source}/></section></main>;
}






