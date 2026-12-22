-- Manual release migration: adds the four lecture 13 flashcards from the runtime card list.
-- Existing card IDs, progress and custom edits are not changed (ON CONFLICT DO NOTHING).
BEGIN;
SET LOCAL standard_conforming_strings = on;

INSERT INTO public.flashcards
  (id, subject_id, slug, question, answer, explanation, multiple_choice, distractors)
VALUES
  ('0b68481b-f69b-a319-33a5-ea7f7081860d', 'tdt4120', 'runtime-np-reduction-direction', 'For å vise at $B$ er NP-hard, hvilken retning må den polynomiske reduksjonen ha?', 'Fra et kjent NP-hardt problem $A$ til $B$: $A \leq_P B$.', 'Hvis $A$ er vanskelig og reduserer til $B$, er $B$ minst like vanskelig som $A$.', false, ARRAY[]::text[]),
  ('1a765deb-6291-8473-bb76-63c344b1a8a9', 'tdt4120', 'runtime-np-complete-definition', 'Hva må et beslutningsproblem oppfylle for å være NP-komplett?', 'Det må være NP-hard og i NP.', 'NP-hardhet gir en nedre grense, og at problemet er i NP gir en øvre grense.', false, ARRAY[]::text[]),
  ('3b7a95e9-602b-25d4-4c5a-bc09c0fd7e04', 'tdt4120', 'runtime-p-equals-np-consequence', 'Hva følger hvis ett NP-komplett problem kan løses i polynomisk tid?', '$P = NP$.', 'Alt i NP reduserer til det NP-komplette problemet, så alt i NP kan løses raskt.', false, ARRAY[]::text[]),
  ('2fdcebe9-602c-790a-2ce8-87a0d3ce2794', 'tdt4120', 'runtime-cook-levin-idea', 'Hvorfor er CIRCUIT-SAT NP-hard?', 'Enhver polynomisk verifikator for et språk i NP kan simuleres av en polynomisk krets, med instansen låst og sertifikatbitene frie.', 'Kretsen gjør samme jobb som verifikatoren, port for port.', false, ARRAY[]::text[])
ON CONFLICT (id) DO NOTHING;

COMMIT;
