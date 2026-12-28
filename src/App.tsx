import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import Team from '@/components/Team';
import Testimonials from '@/components/Testimonials';
import QuoteForm from '@/components/QuoteForm';
import Footer from '@/components/Footer';
import { services, projects, team, testimonials } from '@/data/site';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services services={services} />
        <Gallery projects={projects} />
        <Team team={team} />
        <Testimonials testimonials={testimonials} />
        <QuoteForm />
      </main>
      <Footer />
    </div>
  );
}
