import JournalHeader from "../components/journal/JournalHeader";
import FeaturedEntry from "../components/journal/FeaturedEntry";
import RecentLogs from "../components/journal/RecentLogs";
import Footer from "../components/layout/Footer";

export default function Journal() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow container mx-auto px-6 py-20">
        <JournalHeader />
        <FeaturedEntry />
        <RecentLogs />
      </main>
      <Footer />
    </div>
  );
}
