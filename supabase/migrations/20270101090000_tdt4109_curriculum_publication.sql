-- Opens the curriculum feature of TDT4109 (Informasjonsteknologi, grunnkurs) for ordinary users.
--
-- The lecture pages, the pensum summary (forelesninger/pensum) and the lecture list on the subject page all map to the
-- curriculum feature (see getFeatureForPath in src/subjects/features.ts). Without a row here, SubjectPublicationGate
-- shows «Funksjonen er under utvikling» to everyone but administrators. The subject itself already has
-- subject_publications.is_published = true, so it is listed in the subject overview.
--
-- Only this one row is written. The other features of TDT4109 stay closed: practice (oppgavebanken), notes, pdfs,
-- videos, flashcards, exams, study and algorithm_bank. No other subject is changed.
--
-- Undo: DELETE FROM public.subject_feature_publications WHERE subject_id = 'tdt4109' AND feature_id = 'curriculum';
BEGIN;

INSERT INTO public.subject_feature_publications (subject_id, feature_id, is_published)
VALUES ('tdt4109', 'curriculum', true)
ON CONFLICT (subject_id, feature_id) DO UPDATE SET is_published = EXCLUDED.is_published;

COMMIT;
