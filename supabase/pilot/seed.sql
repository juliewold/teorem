-- Local pilot only: runs in the isolated pilot stack, never in a hosted project.
-- TDT4109 is published here so the pilot can show the lectures. The real publication status is not changed by this file.
-- Prices and the split are preliminary. Lecture 1 is free: no offer names it.

INSERT INTO public.subject_publications (subject_id, is_published) VALUES ('tdt4109', true)
  ON CONFLICT (subject_id) DO UPDATE SET is_published = true;
INSERT INTO public.subject_feature_publications (subject_id, feature_id, is_published) VALUES ('tdt4109', 'curriculum', true)
  ON CONFLICT (subject_id, feature_id) DO UPDATE SET is_published = true;

INSERT INTO public.content_offers (id, title, description, price_ore, is_published, sort_order) VALUES
  ('tdt4109-f2', 'TDT4109 forelesning 2', 'Én betalt forelesning. Foreløpig pris.', 4900, true, 1),
  ('tdt4109-f3-f12', 'TDT4109 forelesning 3 til 12', 'Pakke med forelesningene 3 til 12. Foreløpig pris.', 19900, true, 2);

INSERT INTO public.content_offer_items (offer_id, subject_id, feature_id, item_id) VALUES
  ('tdt4109-f2', 'tdt4109', 'curriculum', 'f2'),
  ('tdt4109-f3-f12', 'tdt4109', 'curriculum', 'f3'),
  ('tdt4109-f3-f12', 'tdt4109', 'curriculum', 'f4'),
  ('tdt4109-f3-f12', 'tdt4109', 'curriculum', 'f5'),
  ('tdt4109-f3-f12', 'tdt4109', 'curriculum', 'f6'),
  ('tdt4109-f3-f12', 'tdt4109', 'curriculum', 'f7'),
  ('tdt4109-f3-f12', 'tdt4109', 'curriculum', 'f8'),
  ('tdt4109-f3-f12', 'tdt4109', 'curriculum', 'f9'),
  ('tdt4109-f3-f12', 'tdt4109', 'curriculum', 'f10'),
  ('tdt4109-f3-f12', 'tdt4109', 'curriculum', 'f11'),
  ('tdt4109-f3-f12', 'tdt4109', 'curriculum', 'f12');
