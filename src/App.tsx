import { lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Shell } from './components/layout/Shell';
import { FeedbackProvider } from './contexts/FeedbackContext';
import { PreferencesProvider, usePreferences } from './contexts/PreferencesContext';
import { StageProvider } from './contexts/StageContext';

const Overview = lazy(() => import('./pages/Overview'));
const Foundations = lazy(() => import('./pages/Foundations'));
const ComponentIndex = lazy(() => import('./pages/Components/ComponentIndex'));
const ComponentPage = lazy(() => import('./pages/Components/ComponentPage'));
const Icons = lazy(() => import('./pages/Icons'));
const Patterns = lazy(() => import('./pages/Patterns'));
const TemplateGallery = lazy(() => import('./pages/Templates/TemplateGallery'));
const TemplatePage = lazy(() => import('./pages/Templates'));
const Applications = lazy(() => import('./pages/Applications'));
const Documentation = lazy(() => import('./pages/Documentation'));
const Changelog = lazy(() => import('./pages/Changelog'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** The root returns to the last section the user visited. */
const Resume = () => <Navigate to={usePreferences().prefs.lastPath || '/overview'} replace />;

export function App() {
  return (
    <PreferencesProvider>
      <FeedbackProvider>
        <StageProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Resume />} />
              <Route element={<Shell />}>
                <Route path="/overview" element={<Overview />} />
                <Route path="/foundations" element={<Navigate to="/foundations/colors" replace />} />
                <Route path="/foundations/:id" element={<Foundations />} />
                <Route path="/components" element={<ComponentIndex />} />
                <Route path="/components/:id" element={<ComponentPage />} />
                <Route path="/icons" element={<Icons />} />
                <Route path="/patterns" element={<Navigate to="/patterns/forms" replace />} />
                <Route path="/patterns/:group" element={<Patterns />} />
                <Route path="/templates" element={<TemplateGallery />} />
                <Route path="/templates/:id" element={<TemplatePage />} />
                <Route path="/applications" element={<Navigate to="/applications/analytics" replace />} />
                <Route path="/applications/:id" element={<Applications />} />
                <Route path="/docs" element={<Navigate to="/docs/introduction" replace />} />
                <Route path="/docs/:id" element={<Documentation />} />
                <Route path="/changelog" element={<Changelog />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </StageProvider>
      </FeedbackProvider>
    </PreferencesProvider>
  );
}
