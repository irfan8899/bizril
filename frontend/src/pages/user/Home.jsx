import { useEffect, useState, lazy, Suspense } from "react";
import api from "../../services/api";

// Lazy load komponen
const Hero = lazy(() => import("../../components/Hero"));
const ServiceSlider = lazy(() => import("../../components/ServiceSlider"));
const About = lazy(() => import("../../components/About"));
const Trust = lazy(() => import("../../components/Trust"));
const ServiceMarketplace = lazy(() => import("../../components/ServiceMarketplace"));
const Corporate = lazy(() => import("../../components/Corporate"));
const GallerySection = lazy(() => import("../../components/GallerySection"));
const Testimonials = lazy(() => import("../../components/Testimonials"));
const PromoBanner = lazy(() => import("../../components/PromoBanner"));
const WhyBizRIL = lazy(() => import("../../components/WhyBizRIL"));
const LocationAndSteps = lazy(() => import("../../components/LocationAndSteps"));
const CTAConsultation = lazy(() => import("../../components/CTAConsultation"));
const Footer = lazy(() => import("../../components/Footer"));

const LoadingFallback = () => (
  <div className="flex items-center justify-center h-64">
    <div className="w-8 h-8 border-2 border-gray-300 rounded-full animate-spin border-t-[#D4AF37]"></div>
  </div>
);

export default function Home() {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Buat AbortController untuk membatalkan request saat komponen unmount
    const abortController = new AbortController();
    let isMounted = true;

    const fetchServices = async () => {
      try {
        setIsLoading(true);
        const res = await api.get("/services/public", {
          signal: abortController.signal
        });
        
        // Hanya set state jika komponen masih mounted
        if (isMounted) {
          setServices(res.data || []);
        }
      } catch (err) {
        // Abaikan error jika karena dibatalkan
        if (err.name !== 'AbortError' && err.code !== 'ERR_CANCELED' && isMounted) {
          console.error("Error fetching services:", err);
          setServices([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchServices();

    // Cleanup: batalkan request saat komponen unmount
    return () => {
      isMounted = false;
      abortController.abort();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Suspense fallback={<LoadingFallback />}>
        <Hero />
      </Suspense>
      
      <Suspense fallback={<LoadingFallback />}>
        <ServiceSlider />
      </Suspense>
      
      <Suspense fallback={<LoadingFallback />}>
        <About />
      </Suspense>
      
      <Suspense fallback={<LoadingFallback />}>
        <Trust />
      </Suspense>
      
      <Suspense fallback={<LoadingFallback />}>
        <ServiceMarketplace services={services} />
      </Suspense>
      
      <Suspense fallback={<LoadingFallback />}>
        <Corporate />
      </Suspense>
      
      <Suspense fallback={<LoadingFallback />}>
        <GallerySection />
      </Suspense>
      
      <Suspense fallback={<LoadingFallback />}>
        <Testimonials />
      </Suspense>
      
      <Suspense fallback={<LoadingFallback />}>
        <PromoBanner />
      </Suspense>
      
      <Suspense fallback={<LoadingFallback />}>
        <WhyBizRIL />
      </Suspense>
      
      <Suspense fallback={<LoadingFallback />}>
        <LocationAndSteps />
      </Suspense>
      
      <Suspense fallback={<LoadingFallback />}>
        <CTAConsultation />
      </Suspense>
      
      <Suspense fallback={<LoadingFallback />}>
        <Footer />
      </Suspense>
    </div>
  );
}