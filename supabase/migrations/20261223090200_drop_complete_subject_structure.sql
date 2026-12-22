-- The removed AI feature was the only caller. Undo: create the function again from the baseline.
DROP FUNCTION public.complete_subject_structure(text, jsonb, jsonb);
