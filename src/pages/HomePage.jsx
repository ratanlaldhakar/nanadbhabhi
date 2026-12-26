import Hero from '../components/Hero';
import About from '../components/About';
import Collections from '../components/Collections';
import CollectionsToGalleryTransition from '../components/CollectionsToGalleryTransition';
import Gallery from '../components/Gallery';
import GalleryToReelsTransition from '../components/GalleryToReelsTransition';
import Reels from '../components/Reels';
import ReelsToDiariesTransition from '../components/ReelsToDiariesTransition';
import ClientDiaries from '../components/ClientDiaries';
import VisitUs from '../components/VisitUs';

export default function HomePage() {
  return (
    <>
      <div className="relative">
        <Hero />
        <About />
      </div>
      <Collections />
      <CollectionsToGalleryTransition />
      <Gallery />
      <GalleryToReelsTransition />
      <Reels />
      <ReelsToDiariesTransition />
      <ClientDiaries />
      <VisitUs />
    </>
  );
}
