BEGIN;

-- Existing PDFs keep their subtopic link. Only PDFs placed directly under
-- a topic use topic_id, so there is no metadata or storage backfill.
ALTER TABLE public.topics
  ADD CONSTRAINT topics_id_subject_id_key UNIQUE (id, subject_id);

ALTER TABLE public.pdfs
  ALTER COLUMN subtopic_id DROP NOT NULL,
  ADD COLUMN topic_id uuid,
  ADD CONSTRAINT pdfs_topic_subject_fkey FOREIGN KEY (topic_id, subject_id)
    REFERENCES public.topics (id, subject_id) ON DELETE SET NULL (topic_id),
  ADD CONSTRAINT pdfs_one_folder_link CHECK (topic_id IS NULL OR subtopic_id IS NULL);

CREATE INDEX pdfs_direct_topic_idx ON public.pdfs (topic_id)
  WHERE topic_id IS NOT NULL;

COMMIT;
