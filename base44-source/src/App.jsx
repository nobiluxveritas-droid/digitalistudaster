import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';

// Layout
import Layout from './components/layout/Layout';

// Pages
import Home from './pages/Home';
import Courses from './pages/Courses';
import GoogleAlapok from './pages/courses/GoogleAlapok';
import Canva from './pages/courses/Canva';
import SzamitogepesAlapok from './pages/courses/SzamitogepesAlapok';
import IosAndroid from './pages/courses/IosAndroid';
import AIAlapozas from './pages/courses/AIAlapozas';
import AIMunkaban from './pages/courses/AIMunkaban';
import AIOtthon from './pages/courses/AIOtthon';
import WebshopKihivas from './pages/courses/WebshopKihivas';
import VallalkozoiAlapok from './pages/courses/VallalkozoiAlapok';
import AIAutomation from './pages/AIAutomation';
import WebDev from './pages/WebDev';
import WebShop from './pages/WebShop';
import MarketingCsomagok from './pages/MarketingCsomagok';
import Consultation from './pages/Consultation';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Checkout from './pages/Checkout';
import LegalPage from './pages/LegalPage';
import HaromTanfolyamAjanlat from './pages/HaromTanfolyamAjanlat';
import Tudastar from './pages/Tudastar';
import Szolgaltatasok from './pages/Szolgaltatasok';
import TudasTarCikk from './pages/TudasTarCikk';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import Portal from './pages/Portal';
import WebshopLatvanyterv from './pages/WebshopLatvanyterv';
import WebshopKerdoiv from './pages/WebshopKerdoiv';
import WeboldalKerdoiv from './pages/WeboldalKerdoiv';
import Referenciak from './pages/Referenciak';
import AIWeboldalLanding from './pages/AIWeboldalLanding';
import AIWebshopLanding from './pages/AIWebshopLanding';
import AIAutomatizacioLanding from './pages/AIAutomatizacioLanding';
import WeboldalVsWebshop from './pages/WeboldalVsWebshop';
import AIAutomatizacioFelmero from './pages/AIAutomatizacioFelmero';
import ElallasUrlap from './pages/ElallasUrlap';
import Esemenyek from './pages/Esemenyek';
import GoogleTanfolyamok from './pages/GoogleTanfolyamok';
import CanvaKepzesek from './pages/CanvaKepzesek';
import AIKepzesek from './pages/AIKepzesek';
import OkostelefonSzamitogep from './pages/OkostelefonSzamitogep';
import WeboldalKihivas from './pages/WeboldalKihivas';
import CourseChrome from './pages/courses/CourseChrome';
import CourseGmail from './pages/courses/CourseGmail';
import CourseDrive from './pages/courses/CourseDrive';
import CourseMeetNaptarFordito from './pages/courses/CourseMeetNaptarFordito';
import CourseYoutubeFotokWallet from './pages/courses/CourseYoutubeFotokWallet';
import CourseGoogleAllIn from './pages/courses/CourseGoogleAllIn';
import CourseCanvaAlapok from './pages/courses/CourseCanvaAlapok';
import CourseCanvaHalado from './pages/courses/CourseCanvaHalado';
import CourseCanvaPro from './pages/courses/CourseCanvaPro';
import CourseAIOtthon from './pages/courses/CourseAIOtthon';
import CourseAIAlapozo from './pages/courses/CourseAIAlapozo';
import CourseAIMunkaban from './pages/courses/CourseAIMunkaban';
import CourseAIAutomatizacio from './pages/courses/CourseAIAutomatizacio';
import CourseTelefonTippek from './pages/courses/CourseTelefonTippek';
import CourseTelefonAlapok from './pages/courses/CourseTelefonAlapok';
import CourseWindowsMac from './pages/courses/CourseWindowsMac';
import CourseTelefonIdosek from './pages/courses/CourseTelefonIdosek';
import CourseUnasAlap from './pages/courses/CourseUnasAlap';
import CourseUnasHalado from './pages/courses/CourseUnasHalado';
import CourseUnasTeljes from './pages/courses/CourseUnasTeljes';
import CourseShoprenterAlap from './pages/courses/CourseShoprenterAlap';
import CourseShoprenterHalado from './pages/courses/CourseShoprenterHalado';
import CourseShoprenterTeljes from './pages/courses/CourseShoprenterTeljes';
import CourseWebshopKihivas from './pages/courses/CourseWebshopKihivas';
import CourseWeboldalKihivas from './pages/courses/CourseWeboldalKihivas';
import CourseVallalkozoiAlapok from './pages/courses/CourseVallalkozoiAlapok';
import ProtectedRoute from './components/ProtectedRoute';
import AdminGuard from './components/admin/AdminGuard';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminCalendar from './pages/admin/AdminCalendar';
import AdminCourses from './pages/admin/AdminCourses';
import AdminPurchases from './pages/admin/AdminPurchases';

// Legal pages
import ASZF from './pages/legal/ASZF';
import Adatkezeles from './pages/legal/Adatkezeles';
import Impresszum from './pages/legal/Impresszum';
import CookieTajekoztato from './pages/legal/CookieTajekoztato';
import ElallasiTajekoztato from './pages/legal/ElallasiTajekoztato';
import FizetesSzamlazas from './pages/legal/FizetesSzamlazas';
import Panaszkezeles from './pages/legal/Panaszkezeles';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-warm-pearl">
        <div className="w-8 h-8 border-4 border-light-orange border-t-pulse-orange rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/tanfolyamok" element={<Courses />} />
        <Route path="/google-alapok" element={<GoogleAlapok />} />
        <Route path="/canva" element={<Canva />} />
        <Route path="/szamitogepes-alapok" element={<SzamitogepesAlapok />} />
        <Route path="/ios-android" element={<IosAndroid />} />
        <Route path="/ai-alapozas" element={<AIAlapozas />} />
        <Route path="/ai-a-munkaban" element={<AIMunkaban />} />
        <Route path="/ai-otthon" element={<AIOtthon />} />
        <Route path="/webshop-kihivas" element={<WebshopKihivas />} />
        <Route path="/vallalkozoi-digitalis-alapok" element={<VallalkozoiAlapok />} />
        <Route path="/ai-automatizacio-cegeknek" element={<AIAutomation />} />
        <Route path="/weboldal-keszites" element={<WebDev />} />
        <Route path="/webshop-keszites" element={<WebShop />} />
        <Route path="/marketing-csomagok" element={<MarketingCsomagok />} />
        <Route path="/konzultacio" element={<Consultation />} />
        <Route path="/rolam" element={<About />} />
        <Route path="/kapcsolat" element={<Contact />} />
        <Route path="/gyik" element={<FAQ />} />
        <Route path="/szolgaltatasok" element={<Szolgaltatasok />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/aszf" element={<ASZF />} />
        <Route path="/adatkezeles" element={<Adatkezeles />} />
        <Route path="/impresszum" element={<Impresszum />} />
        <Route path="/cookie-tajekoztato" element={<CookieTajekoztato />} />
        <Route path="/elallas" element={<ElallasiTajekoztato />} />
        <Route path="/elallasi-tajekoztato" element={<ElallasiTajekoztato />} />
        <Route path="/fizetes-szamlazas" element={<FizetesSzamlazas />} />
        <Route path="/fizetes-es-szamlazas" element={<FizetesSzamlazas />} />
        <Route path="/panaszkezeles" element={<Panaszkezeles />} />
        <Route path="/tudastar" element={<Tudastar />} />
        <Route path="/tudastar/:slug" element={<TudasTarCikk />} />
        <Route path="/analytics" element={<AnalyticsDashboard />} />
        <Route path="/portal" element={<Portal />} />
        <Route path="/webshop-latvanyterves-arajanlat" element={<WebshopLatvanyterv />} />
        <Route path="/webshop-kerdoiv" element={<WebshopKerdoiv />} />
        <Route path="/latvanyterves-arajanlat" element={<WeboldalKerdoiv />} />
        <Route path="/referenciak" element={<Referenciak />} />
        <Route path="/ai-weboldal-latvanyterv" element={<AIWeboldalLanding />} />
        <Route path="/ai-webshop-latvanyterv" element={<AIWebshopLanding />} />
        <Route path="/ai-automatizacio-cegeknek" element={<AIAutomatizacioLanding />} />
        <Route path="/ai-automatizacio-felmero" element={<AIAutomatizacioFelmero />} />
        <Route path="/elallas-a-szerzodestol" element={<ElallasUrlap />} />
        <Route path="/esemenyek" element={<Esemenyek />} />
        <Route path="/google-tanfolyamok" element={<GoogleTanfolyamok />} />
        <Route path="/canva-kepzesek" element={<CanvaKepzesek />} />
        <Route path="/ai-kepzesek" element={<AIKepzesek />} />
        <Route path="/okostelefon-szamitogep" element={<OkostelefonSzamitogep />} />
        <Route path="/weboldal-kihivas" element={<WeboldalKihivas />} />
        <Route path="/tanfolyamok/google-chrome" element={<CourseChrome />} />
        <Route path="/tanfolyamok/google-gmail" element={<CourseGmail />} />
        <Route path="/tanfolyamok/google-drive" element={<CourseDrive />} />
        <Route path="/tanfolyamok/google-meet-naptar-fordito" element={<CourseMeetNaptarFordito />} />
        <Route path="/tanfolyamok/youtube-fotok-wallet" element={<CourseYoutubeFotokWallet />} />
        <Route path="/tanfolyamok/google-all-in" element={<CourseGoogleAllIn />} />
        <Route path="/tanfolyamok/canva-alapok" element={<CourseCanvaAlapok />} />
        <Route path="/tanfolyamok/canva-halado" element={<CourseCanvaHalado />} />
        <Route path="/tanfolyamok/canva-pro" element={<CourseCanvaPro />} />
        <Route path="/tanfolyamok/ai-otthon" element={<CourseAIOtthon />} />
        <Route path="/tanfolyamok/ai-alapozo" element={<CourseAIAlapozo />} />
        <Route path="/tanfolyamok/ai-a-munkaban" element={<CourseAIMunkaban />} />
        <Route path="/tanfolyamok/ai-automatizacio-cegeknek" element={<CourseAIAutomatizacio />} />
        <Route path="/tanfolyamok/android-iphone-tippek" element={<CourseTelefonTippek />} />
        <Route path="/tanfolyamok/android-iphone-alapismeretek" element={<CourseTelefonAlapok />} />
        <Route path="/tanfolyamok/windows-mac-alapismeretek" element={<CourseWindowsMac />} />
        <Route path="/tanfolyamok/okostelefon-kezeles-idosebbeknek" element={<CourseTelefonIdosek />} />
        <Route path="/tanfolyamok/unas-admin-alap" element={<CourseUnasAlap />} />
        <Route path="/tanfolyamok/unas-admin-halado" element={<CourseUnasHalado />} />
        <Route path="/tanfolyamok/unas-admin-teljes" element={<CourseUnasTeljes />} />
        <Route path="/tanfolyamok/shoprenter-admin-alap" element={<CourseShoprenterAlap />} />
        <Route path="/tanfolyamok/shoprenter-admin-halado" element={<CourseShoprenterHalado />} />
        <Route path="/tanfolyamok/shoprenter-admin-teljes" element={<CourseShoprenterTeljes />} />
        <Route path="/tanfolyamok/webshop-kihivas" element={<CourseWebshopKihivas />} />
        <Route path="/tanfolyamok/weboldal-kihivas" element={<CourseWeboldalKihivas />} />
        <Route path="/tanfolyamok/vallalkozoi-digitalis-alapok" element={<CourseVallalkozoiAlapok />} />
        <Route path="/weblap-vagy-webshop-kulonbseg" element={<WeboldalVsWebshop />} />

        <Route path="*" element={<PageNotFound />} />
      </Route>
      <Route path="/3-tanfolyam-ajanlat" element={<HaromTanfolyamAjanlat />} />
      {/* Admin routes */}
      <Route path="/admin" element={<AdminGuard />}>
        <Route index element={<AdminDashboard />} />
        <Route path="tanfolyamok" element={<AdminCourses />} />
        <Route path="naptar" element={<AdminCalendar />} />
        <Route path="vasarlasok" element={<AdminPurchases />} />
        <Route path="ugyfelek" element={<AdminDashboard />} />
        <Route path="automatizmusok" element={<AdminDashboard />} />
      </Route>
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App