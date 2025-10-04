import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"
import { lazy, Suspense } from "react"
import ScrollToTop from "../components/common/ScrollToTop"

// Layout
import MainLayout from "../layouts/MainLayout"

// Loading Component
const LoadingSpinner = () => (
    <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary)]"></div>
    </div>
)

// Lazy load all pages
const Home = lazy(() => import("../pages/home/Home"))
const About = lazy(() => import("../pages/About/About"))
const Contact = lazy(() => import("../pages/Contact/Contact"))
const FAQs = lazy(() => import("../pages/FAQs/FAQs"))
const PrivacyPolicy = lazy(() => import("../pages/PrivacyPolicy/PrivacyPolicy"))

// Services
const MutualFunds = lazy(() => import("../pages/services/MutualFunds/MutualFunds"))
const LifeInsurance = lazy(() => import("../pages/services/LifeInsurance/LifeInsurance"))
const IncomeTaxAdvisory = lazy(() => import("../pages/services/IncomeTaxAdvisory/IncomeTaxAdvisory"))
const GSTAdvisory = lazy(() => import("../pages/services/GSTAdvisory/GSTAdvisory"))

// Loan Services
const HomeLoan = lazy(() => import("../pages/services/Loans/HomeLoan/HomeLoan"))
const MortgageLoan = lazy(() => import("../pages/services/Loans/MortgageLoan/MortgageLoan"))
const ShopLoan = lazy(() => import("../pages/services/Loans/ShopLoan/ShopLoan"))
const CarLoan = lazy(() => import("../pages/services/Loans/CarLoan/CarLoan"))
const BusinessLoan = lazy(() => import("../pages/services/Loans/BusinessLoan/BusinessLoan"))
const OverdraftCashCredit = lazy(() => import("../pages/services/Loans/OverdraftCashCredit/OverdraftCashCredit"))
const PersonalLoan = lazy(() => import("../pages/services/Loans/PersonalLoan/PersonalLoan"))
const MachineryLoan = lazy(() => import("../pages/services/Loans/MachineryLoan/MachineryLoan"))
const BalanceTransferTopup = lazy(() => import("../pages/services/Loans/BalanceTransferTopup/BalanceTransferTopup"))
const ProjectFinance = lazy(() => import("../pages/services/Loans/ProjectFinance/ProjectFinance"))

// Calculators
// import SIPCalculator from "@/pages/Calculators/SIPCalculator"
// import LumpsumCalculator from "@/pages/Calculators/LumpsumCalculator"
// import SWPCalculator from "@/pages/Calculators/SWPCalculator"
// import StepUpSIPCalculator from "@/pages/Calculators/StepUpSIPCalculator"
// import MFvsFDCalculator from "@/pages/Calculators/MFvsFDCalculator"
// import MFvsPPFCalculator from "@/pages/Calculators/MFvsPPFCalculator"
// import EMICalculator from "@/pages/Calculators/EMICalculator"

function AnimatedRoutes() {
    const location = useLocation()
    return (
        <div key={location.pathname} className="page-transition">
            <Suspense fallback={<LoadingSpinner />}>
                <Routes location={location}>
                    {/* Core Pages */}
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/faqs" element={<FAQs />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />

                    {/* Services */}
                    <Route path="/mutual-funds" element={<MutualFunds />} />
                    <Route path="/life-insurance" element={<LifeInsurance />} />
                    <Route path="/income-tax-advisory" element={<IncomeTaxAdvisory />} />
                    <Route path="/gst-advisory" element={<GSTAdvisory />} />

                    {/* Loan Services */}
                    <Route path="/loans/home" element={<HomeLoan />} />
                    <Route path="/loans/mortgage" element={<MortgageLoan />} />
                    <Route path="/loans/shop" element={<ShopLoan />} />
                    <Route path="/loans/car" element={<CarLoan />} />
                    <Route path="/loans/business" element={<BusinessLoan />} />
                    <Route path="/loans/overdraft-cash-credit" element={<OverdraftCashCredit />} />
                    <Route path="/loans/personal" element={<PersonalLoan />} />
                    <Route path="/loans/machinery" element={<MachineryLoan />} />
                    <Route path="/loans/balance-transfer-topup" element={<BalanceTransferTopup />} />
                    <Route path="/loans/project-finance" element={<ProjectFinance />} />

                    {/* Calculators
              <Route path="/calculators/sip" element={<SIPCalculator />} />
              <Route path="/calculators/lumpsum" element={<LumpsumCalculator />} />
              <Route path="/calculators/swp" element={<SWPCalculator />} />
              <Route path="/calculators/stepup-sip" element={<StepUpSIPCalculator />} />
              <Route path="/calculators/mf-vs-fd" element={<MFvsFDCalculator />} />
              <Route path="/calculators/mf-vs-ppf" element={<MFvsPPFCalculator />} />
              <Route path="/calculators/emi" element={<EMICalculator />} /> */}

                    {/* 404 Page (Optional) */}
                    <Route path="*" element={<h1 className="text-center mt-10">404 - Page Not Found</h1>} />
                </Routes>
            </Suspense>
        </div>
    )
}

function AppRouter() {
    return (
        <Router>
            <MainLayout>
                <ScrollToTop />
                <AnimatedRoutes />
            </MainLayout>
        </Router>
    )
}

export default AppRouter
