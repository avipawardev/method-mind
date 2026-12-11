import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { PageMeta } from "./lib/PageMeta";
import { AuthProvider } from "./lib/auth";
import { StoreProvider } from "./lib/store";
import { LearnLayout } from "./pages/LearnLayout";
import { HomePage } from "./pages/HomePage";
import { AlgorithmsPage } from "./pages/AlgorithmsPage";
import { SheetPage, SprintPage } from "./pages/SheetPage";
import { TopicPage } from "./pages/TopicPage";
import { PracticePage } from "./pages/PracticePage";
import {
  AptitudePage,
  NotFound,
  PuzzleListPage,
  PuzzlePage,
  ReadingPage,
  ReviewPage,
  SandboxPage,
} from "./pages/StudyPages";
import { AlgorithmDesk, AssignmentDesk } from "./pages/AssignmentDesk";
import { JavaScriptCoursePage, JavaScriptDesk, JavaScriptPadPage, JavaScriptSessionPage } from "./pages/JavaScriptPages";
import { CoursesPage, PythonCoursePage, PythonPadPage, PythonPracticePage, PythonSessionPage } from "./pages/PythonPages";
import { ProfileEditPage, ProfilePage } from "./pages/ProfilePage";
import { LoginPage } from "./pages/LoginPage";
import { RankingPage } from "./pages/RankingPage";
import { SupportPage } from "./pages/SupportPage";
import { MentorshipPage } from "./pages/MentorshipPage";
import { AboutPage, ContactPage, PricingPage, PrivacyPage, RefundPage, TermsPage } from "./pages/PolicyPages";
import {
  CertificatesPage,
  CompaniesPage,
  CompanyCodePage,
  CompanyMockPage,
  CompanyPage,
  DailyPage,
  FreePracticePage,
  PlanPage,
  SharePage,
  WeakPage,
  WeeklyMockPage,
} from "./pages/HabitPages";

export default function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <BrowserRouter>
        <PageMeta />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/refund" element={<RefundPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/learn" element={<LearnLayout />}>
            <Route index element={<Navigate to="courses" replace />} />
            <Route path="javascript" element={<JavaScriptCoursePage />} />
            <Route path="javascript/pad" element={<JavaScriptPadPage />} />
            <Route path="javascript/:conceptId/assign" element={<JavaScriptDesk />} />
            <Route path="javascript/:conceptId" element={<JavaScriptSessionPage />} />
            <Route path="python" element={<PythonCoursePage />} />
            <Route path="python/pad" element={<PythonPadPage />} />
            <Route path="python/practice/:problemId" element={<PythonPracticePage />} />
            <Route path="python/:conceptId/assign" element={<AssignmentDesk />} />
            <Route path="python/:conceptId" element={<PythonSessionPage />} />
            <Route path="algorithms" element={<AlgorithmsPage />} />
            <Route path="algorithms/:topicId/assign" element={<AlgorithmDesk />} />
            <Route path="algorithms/:topicId" element={<TopicPage />} />
            <Route path="sheet/:sheetId" element={<SheetPage />} />
            <Route path="sprint" element={<SprintPage />} />
            <Route path="topic/:topicId" element={<TopicPage />} />
            <Route path="practice/:problemId" element={<PracticePage />} />
            <Route path="sandbox" element={<SandboxPage />} />
            <Route path="domain" element={<Navigate to="/learn/courses" replace />} />
            <Route path="domain/:topicId" element={<Navigate to="/learn/courses" replace />} />
            <Route path="aptitude" element={<AptitudePage />} />
            <Route path="aptitude/:topicId" element={<ReadingPage area="aptitude" />} />
            <Route path="puzzles" element={<PuzzleListPage />} />
            <Route path="puzzles/:puzzleId" element={<PuzzlePage />} />
            <Route path="free" element={<FreePracticePage />} />
            <Route path="daily" element={<DailyPage />} />
            <Route path="mock" element={<WeeklyMockPage />} />
            <Route path="mocks" element={<CompanyMockPage />} />
            <Route path="companies" element={<CompaniesPage />} />
            <Route path="companies/:companyId/code" element={<CompanyCodePage />} />
            <Route path="companies/:companyId" element={<CompanyPage />} />
            <Route path="plan" element={<PlanPage />} />
            <Route path="weak" element={<WeakPage />} />
            <Route path="certificates" element={<CertificatesPage />} />
            <Route path="share" element={<SharePage />} />
            <Route path="courses" element={<CoursesPage />} />
            <Route path="ranking" element={<RankingPage />} />
            <Route path="support" element={<SupportPage />} />
            <Route path="mentorship" element={<MentorshipPage />} />
            <Route path="review" element={<ReviewPage />} />
            <Route path="profile/edit" element={<ProfileEditPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
        </BrowserRouter>
      </StoreProvider>
    </AuthProvider>
  );
}
