import { SubjectBackProvider } from "./components/subjects/SubjectNavigation/SubjectBackContext";
import { RegistrationReturn } from "./components/auth/RegistrationReturn";
import { AdminSubjectFeaturesPage } from "./pages/admin/AdminPage/AdminSubjectFeaturesPage";
import { AdminSubjectsPage } from "./pages/admin/AdminPage/AdminSubjectsPage";
import { SubjectPublicationGate } from "./components/subjects/SubjectPublicationGate/SubjectPublicationGate";
import { ContentAccess } from "./components/auth/ContentAccess/ContentAccess";
import { ConceptReviewPage } from "./pages/admin/ConceptReviewPage/ConceptReviewPage";
import { CurriculumLayout } from "./components/subjects/CurriculumLayout/CurriculumLayout";
import { LegacyTemaRedirect } from "./components/subjects/LegacyTemaRedirect/LegacyTemaRedirect";
import { CurriculumOverviewPage } from "./pages/subjects/curriculum/CurriculumOverviewPage";
import { CurriculumUnitPage } from "./pages/subjects/curriculum/CurriculumUnitPage";
import { FormulaCollectionPage } from "./pages/subjects/curriculum/FormulaCollectionPage";
import { SymbolsPage } from "./pages/subjects/curriculum/SymbolsPage";
import { ConceptGlossaryPage } from "./pages/subjects/curriculum/ConceptGlossaryPage";
import { NotesLayout } from "./components/notes/NotesLayout/NotesLayout";
import { LoginPage } from "./pages/auth/LoginPage/LoginPage";
import { RegisterPage } from "./pages/auth/RegisterPage/RegisterPage";
import { Navigate, Routes, Route } from "react-router-dom";
import { AppRouter } from "./seo/AppRouter";
import { lazy, Suspense, type ReactNode } from "react";
import { LoadingPlaceholder } from "./components/common/LoadingPlaceholder/LoadingPlaceholder";
import { ThemeProvider } from "./context/ThemeProvider";
import { SemesterSubjectsProvider } from "./context/SemesterSubjectsProvider";
import { Navbar } from "./components/layout/Navbar/Navbar";
import { KeepScrollPosition } from "./components/layout/KeepScrollPosition/KeepScrollPosition";
import { HomePage } from "./pages/home/HomePage/HomePage";
import { SubjectNavigation } from "./components/subjects/SubjectNavigation/SubjectNavigation";
import { PublicSubjectCatalog } from "./pages/subjects/PublicSubjects/PublicSubjects";
import { SubjectPage } from "./pages/subjects/SubjectPage/SubjectPage";
import { NotesPage } from "./pages/notes/NotesPage/NotesPage";
import { NotePage } from "./pages/notes/NotePage/NotePage";
import { FlashcardsPage } from "./pages/flashcards/FlashcardsPage/FlashcardsPage";
import { TopicFlashcardsPage } from "./pages/flashcards/TopicFlashcardsPage/TopicFlashcardsPage";
import { VideosPage } from "./pages/videos/VideosPage/VideosPage";
import { ExamHubRedirect } from "./pages/exams/ExamHubPage/ExamHubRedirect";
import { AllNotesPage } from "./pages/notes/AllNotesPage/AllNotesPage";
import { AllFlashcardsPage } from "./pages/flashcards/AllFlashcardsPage/AllFlashcardsPage";
import { AllVideosPage } from "./pages/videos/AllVideosPage/AllVideosPage";
import { PdfsPage } from "./pages/pdfs/PdfsPage/PdfsPage";
import { PdfViewerPage } from "./pages/pdfs/PdfViewerPage/PdfViewerPage";
import { AllPdfsPage } from "./pages/pdfs/AllPdfsPage/AllPdfsPage";
import { SemesterStartPage } from "./pages/subjects/SemesterStartPage/SemesterStartPage";
import { YearPage } from "./pages/subjects/YearPage/YearPage";
import { StudyPlanPage } from "./pages/study/StudyPlanPage/StudyPlanPage";
import { BookProgressPage } from "./pages/study/BookProgressPage/BookProgressPage";
import { MySubjectsPage } from "./pages/subjects/MySubjectsPage/MySubjectsPage";
import { FavoritesPage } from "./pages/FavoritesPage/FavoritesPage";
import { ProtectedRoute } from "./components/auth/ProtectedRoute/ProtectedRoute";
import { PublicOnlyRoute } from "./components/auth/PublicOnlyRoute/PublicOnlyRoute";
import { ForgotPasswordPage } from "./pages/auth/ForgotPasswordPage/ForgotPasswordPage";
import { UpdatePasswordPage } from "./pages/auth/UpdatePasswordPage/UpdatePasswordPage";
import { ProfilePage } from "./pages/ProfilePage/ProfilePage";
import { YearsPage } from "./pages/subjects/YearsPage/YearsPage";
import { SemesterPlanPage } from "./pages/subjects/SemesterPlanPage/SemesterPlanPage";
import { SettingsPage } from "./pages/SettingsPage/SettingsPage";
import { GoogleReauthReturn } from "./components/auth/GoogleReauthReturn/GoogleReauthReturn";
import { PrivacyPage } from "./pages/PrivacyPage/PrivacyPage";
import { Footer } from "./components/layout/Footer/Footer";
import { NotFoundPage } from "./pages/NotFoundPage/NotFoundPage";
import { TermsPage } from "./pages/TermsPage/TermsPage";
import { AdminPage } from "./pages/admin/AdminPage/AdminPage";
import { AdminRoute } from "./components/auth/AdminRoute/AdminRoute";
import { AdminPdfsPage } from "./pages/admin/AdminPdfsPage/AdminPdfsPage";
import { AdminNotesPage } from "./pages/admin/AdminNotesPage/AdminNotesPage";
import { AdminFlashcardsPage } from "./pages/admin/AdminFlashcardsPage/AdminFlashcardsPage";
import { AdminVideosPage } from "./pages/admin/AdminVideosPage/AdminVideosPage";
import { AdminSubjectStructurePage } from "./pages/admin/AdminSubjectStructurePage/AdminSubjectStructurePage";
import { CoursesPage } from "./pages/courses/CoursesPage";
import { CoursePage } from "./pages/courses/CoursePage";
import { LessonPage } from "./pages/courses/LessonPage";
import { PurchasesPage } from "./pages/courses/PurchasesPage";
import { AdminCoursesPage } from "./pages/courses/AdminCoursesPage";
import { AdminExamsPage } from "./pages/admin/AdminExamsPage/AdminExamsPage";
import { AdminStudyPlansPage } from "./pages/admin/AdminStudyPlansPage/AdminStudyPlansPage";
import { FolderPage } from "./pages/notes/FolderPage/FolderPage";
import { CalendarPage } from "./pages/CalendarPage/CalendarPage";
import { AdminBooksPage } from "./pages/admin/AdminBooksPage/AdminBooksPage";
import { ConceptPage } from "./pages/concepts/ConceptPage/ConceptPage";
import { TopicPage } from "./pages/subjects/TopicPage/TopicPage";
import { SubtopicPage } from "./pages/subjects/SubtopicPage/SubtopicPage";
import { LazyForelesningerPage } from "./pages/subjects/ForelesningerPage/LazyForelesningerPage";
import { AdminConceptsPage } from "./pages/admin/AdminConceptsPage/AdminConceptsPage";

// Eksamenssidene bruker eksamensbanken, som bygges av innholdet i alle forelesningene. Koden lastes
// derfor først når en eksamensside åpnes, slik at forsiden og fagsidene ikke laster alt på forhånd.
const ExamHubPage = lazy(() =>
  import("./pages/exams/ExamHubPage/ExamHubPage").then(module => ({ default: module.ExamHubPage }))
);
const ExamAttemptPage = lazy(() =>
  import("./pages/exams/ExamAttemptPage/ExamAttemptPage").then(module => ({ default: module.ExamAttemptPage }))
);
const ExamOverviewPage = lazy(() =>
  import("./pages/exams/ExamOverviewPage/ExamOverviewPage").then(module => ({ default: module.ExamOverviewPage }))
);
const ExamViewerPage = lazy(() =>
  import("./pages/exams/ExamViewerPage/ExamViewerPage").then(module => ({ default: module.ExamViewerPage }))
);
// Øvingsoppgavene og programmeringssidene er egne fag med eget innhold. De lastes også først når siden åpnes.
const PracticePage = lazy(() =>
  import("./pages/study/PracticePage/PracticePage").then(module => ({ default: module.PracticePage }))
);
const ProgrammingPage = lazy(() =>
  import("./pages/programming/ProgrammingPage/ProgrammingPage").then(module => ({ default: module.ProgrammingPage }))
);
const ProgrammingTopicPage = lazy(() =>
  import("./pages/programming/ProgrammingTopicPage/ProgrammingTopicPage").then(module => ({ default: module.ProgrammingTopicPage }))
);

// Private notater finnes bare for administratoren, så studentene laster dem aldri.
const PrivateNotesLayout = lazy(() =>
  import("./pages/notes/PrivateNotes/PrivateNotesLayout").then(module => ({ default: module.PrivateNotesLayout }))
);
const PrivateNotesPage = lazy(() =>
  import("./pages/notes/PrivateNotes/PrivateNotesPage").then(module => ({ default: module.PrivateNotesPage }))
);
const PrivateNotePage = lazy(() =>
  import("./pages/notes/PrivateNotes/PrivateNotePage").then(module => ({ default: module.PrivateNotePage }))
);

function PageSuspense({ children, label = "Laster side…" }: { children: ReactNode; label?: string }) {
  return <Suspense fallback={<LoadingPlaceholder label={label} />}>{children}</Suspense>;
}

function App() {
  return (
    <ThemeProvider>
    <SemesterSubjectsProvider>
    <AppRouter>
      <GoogleReauthReturn />
      <ContentAccess>
      <KeepScrollPosition />
      <Navbar />

      <div className="app-workspace" id="app-content" tabIndex={-1}>
      <SubjectPublicationGate>
      <SubjectBackProvider>
      <SubjectNavigation />
      <div className="app-page">
      <Routes>
        <Route element={<AdminRoute><PageSuspense><PrivateNotesLayout /></PageSuspense></AdminRoute>}>
          {["/mine-notater", "/fag/:subjectId/mine-notater"].map(path => <Route key={path} path={path}>
            <Route index element={<PrivateNotesPage />} />
            <Route path="mappe/:folderId" element={<PrivateNotesPage />} />
            <Route path=":noteId" element={<PrivateNotePage />} />
          </Route>)}
        </Route>
        <Route path="/admin/fag/:subjectId" element={<AdminRoute><AdminSubjectFeaturesPage /></AdminRoute>} />
        <Route path="/admin/fag" element={<AdminRoute><AdminSubjectsPage /></AdminRoute>} />
        <Route path="/admin/kurs" element={<AdminRoute><AdminCoursesPage /></AdminRoute>} />
        <Route path="/kurs" element={<CoursesPage />} />
        <Route path="/kurs/:courseId" element={<CoursePage />} />
        <Route path="/kurs/:courseId/leksjon/:lessonId" element={<ProtectedRoute skipSemesterSetup><LessonPage /></ProtectedRoute>} />
        <Route path="/mine-kjop" element={<ProtectedRoute skipSemesterSetup><PurchasesPage /></ProtectedRoute>} />
        <Route
          path="/logg-inn"
          element={
            <PublicOnlyRoute>
              <LoginPage />
            </PublicOnlyRoute>
          }
        />

        <Route
          path="/registrer"
          element={
            <PublicOnlyRoute>
              <RegisterPage />
            </PublicOnlyRoute>
          }
        />

        <Route
          path="/glemt-passord"
          element={
            <PublicOnlyRoute>
              <ForgotPasswordPage />
            </PublicOnlyRoute>
          }
        />

        <Route
          path="/profil"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route path="/oppdater-passord" element={<UpdatePasswordPage />} />
        <Route path="/" element={<RegistrationReturn><HomePage /></RegistrationReturn>} />
        <Route path="/AboutPage" element={<Navigate to="/" replace />} />
        <Route path="/din-side" element={<Navigate to="/min-side" replace />} />
        <Route path="/min-side" element={<ProtectedRoute><MySubjectsPage /></ProtectedRoute>} />
        <Route path="/min-side/fag" element={<ProtectedRoute><SemesterStartPage edit /></ProtectedRoute>} />
        <Route path="/personvern" element={<PrivacyPage />} />
        <Route path="/vilkar" element={<TermsPage />} />

        <Route path="/fag" element={<PublicSubjectCatalog />} />
        <Route path="/fag/:subjectId" element={<SubjectPage />} />
        <Route path="/fag/:subjectId/fremdrift" element={<SubjectPage progress />} />

        <Route path="/fag/:subjectId/pensum" element={<SubjectPage section="laer-pensum" />} />
        <Route path="/fag/:subjectId/ressurser" element={<SubjectPage section="studiemateriale" />} />
        <Route path="/fag/:subjectId/oving" element={<SubjectPage section="oving" />} />

        <Route path="/fag/:subjectId/tema" element={<ProtectedRoute><LegacyTemaRedirect><CurriculumLayout /></LegacyTemaRedirect></ProtectedRoute>}>
          <Route index element={<CurriculumOverviewPage />} />
          <Route path="pensum/:unitId" element={<CurriculumUnitPage />} />
          <Route path="formler" element={<FormulaCollectionPage />} />
          <Route path="symboler" element={<SymbolsPage />} />
          <Route path="begreper" element={<ConceptGlossaryPage />} />
          <Route path=":topicId" element={<TopicPage />} />
          <Route path=":topicId/undertema/:subtopicId" element={<SubtopicPage />} />
        </Route>

        <Route
          path="/fag/:subjectId/forelesninger/*"
          element={
            <ProtectedRoute>
              <Suspense fallback={<LoadingPlaceholder label="Laster forelesninger…" />}>
                <LazyForelesningerPage />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route path="/fag/:subjectId/notater" element={<ProtectedRoute><NotesLayout /></ProtectedRoute>}>
          <Route index element={<NotesPage />} />
          <Route path="mappe/:folderId" element={<FolderPage />} />
          <Route path=":noteId" element={<NotePage />} />
        </Route>

        <Route
          path="/fag/:subjectId/flashcards"
          element={
            <ProtectedRoute>
              <FlashcardsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/fag/:subjectId/flashcards/:topicId"
          element={
            <ProtectedRoute>
              <TopicFlashcardsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/fag/:subjectId/oppgaver"
          element={
            <ProtectedRoute>
              <PageSuspense><PracticePage /></PageSuspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/fag/:subjectId/videoer"
          element={
            <ProtectedRoute>
              <VideosPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/fag/:subjectId/eksamen"
          element={
            <ProtectedRoute>
              <PageSuspense label="Laster eksamen…"><ExamHubPage tab="sett" /></PageSuspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/fag/:subjectId/eksamen/forsok"
          element={
            <ProtectedRoute>
              <PageSuspense label="Laster eksamen…"><ExamHubPage tab="forsok" /></PageSuspense>
            </ProtectedRoute>
          }
        />

        <Route path="/fag/:subjectId/eksamen/tidligere" element={<ExamHubRedirect />} />
        <Route path="/fag/:subjectId/eksamen/simulering" element={<ExamHubRedirect />} />

        <Route
          path="/fag/:subjectId/eksamen/forsok/:attemptId"
          element={
            <ProtectedRoute>
              <PageSuspense label="Laster eksamen…"><ExamAttemptPage /></PageSuspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/notater"
          element={
            <ProtectedRoute>
              <AllNotesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/flashcards"
          element={
            <ProtectedRoute>
              <AllFlashcardsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/videoer"
          element={
            <ProtectedRoute>
              <AllVideosPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/fag/:subjectId/pdfs"
          element={
            <ProtectedRoute>
              <PdfsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/fag/:subjectId/pdfs/:pdfId"
          element={
            <ProtectedRoute>
              <PdfViewerPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pdfs"
          element={
            <ProtectedRoute>
              <AllPdfsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/semesterstart"
          element={
            <ProtectedRoute>
              <SemesterStartPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/klassetrinn"
          element={
            <ProtectedRoute>
              <YearsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/klassetrinn/:year"
          element={
            <ProtectedRoute>
              <YearPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/eksamen"
          element={
            <ProtectedRoute>
              <PageSuspense label="Laster eksamen…"><ExamOverviewPage /></PageSuspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/kalender"
          element={
            <ProtectedRoute>
              <CalendarPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/fag/:subjectId/studieplan"
          element={
            <ProtectedRoute>
              <StudyPlanPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/fag/:subjectId/bok/:bookId"
          element={
            <ProtectedRoute>
              <BookProgressPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/programmering"
          element={
            <ProtectedRoute>
              <PageSuspense><ProgrammingPage /></PageSuspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/programmering/:topicId"
          element={
            <ProtectedRoute>
              <PageSuspense><ProgrammingTopicPage /></PageSuspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/programmering/:topicId/:lessonId"
          element={
            <ProtectedRoute>
              <PageSuspense><ProgrammingTopicPage /></PageSuspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/FavoritesPage"
          element={
            <ProtectedRoute>
              <FavoritesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/fag/:subjectId/eksamen/:source/:examId"
          element={
            <ProtectedRoute>
              <PageSuspense label="Laster eksamen…"><ExamViewerPage /></PageSuspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/fag/:subjectId/eksamen/:source/:examId/:view/:task?"
          element={
            <ProtectedRoute>
              <PageSuspense label="Laster eksamen…"><ExamViewerPage /></PageSuspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/fagplan"
          element={
            <ProtectedRoute>
              <SemesterPlanPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/innstillinger"
          element={
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminPage />
            </AdminRoute>
          }
        />

        <Route
          path="/concepts/:slug"
          element={
            <ProtectedRoute>
              <ConceptPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/pdfs"
          element={
            <AdminRoute>
              <AdminPdfsPage />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/notater"
          element={
            <AdminRoute>
              <AdminNotesPage />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/flashcards"
          element={
            <AdminRoute>
              <AdminFlashcardsPage />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/videoer"
          element={
            <AdminRoute>
              <AdminVideosPage />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/subject-struktur"
          element={
            <AdminRoute>
              <AdminSubjectStructurePage />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/eksamener"
          element={
            <AdminRoute>
              <AdminExamsPage />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/studieplaner"
          element={
            <AdminRoute>
              <AdminStudyPlansPage />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/boker"
          element={
            <AdminRoute>
              <AdminBooksPage />
            </AdminRoute>
          }
        />

        <Route path="/admin/concepts/review" element={<AdminRoute><ConceptReviewPage /></AdminRoute>} />
        <Route
          path="/admin/concepts"
          element={
            <AdminRoute>
              <AdminConceptsPage />
            </AdminRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </div>
      </SubjectBackProvider>
      </SubjectPublicationGate>
      <Footer />
      </div>
    </ContentAccess>
    </AppRouter>
    </SemesterSubjectsProvider>
    </ThemeProvider>
  );
}

export default App;
