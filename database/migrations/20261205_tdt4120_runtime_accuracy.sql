-- Manual deployment: apply in Supabase when releasing the runtime corrections.
-- Restrict the update to the original text so custom edits are preserved.
BEGIN;

UPDATE public.flashcards AS card
SET question = correction.new_question,
    answer = correction.new_answer
FROM (VALUES
  ('dd3a3f0d-18fc-02ae-4341-27719ef838c1', 'runtime-insertion-average', 'Hva er kjøretiden til Insertion-Sort i gjennomsnitt for en uniformt tilfeldig permutasjon?', '$\Theta(n^2)$', 'Hva er kjøretiden til Insertion-Sort i gjennomsnitt over uniforme permutasjoner av $n$ ulike nøkler?', '$\Theta(n^2)$'),
  ('289dbf21-f92b-8d3c-66c5-d838c44fa7e2', 'runtime-hash-search-expected', 'Hva er kjøretiden til Chained-Hash-Search i forventning med uniform hashing og lastfaktor $\alpha=n/m$?', '$\Theta(1+\alpha)$', 'Hva er forventet kjøretid for et mislykket Chained-Hash-Search med uniform hashing, konstant hashkostnad og lastfaktor $\alpha=n/m$?', '$\Theta(1+\alpha)$'),
  ('be10cf45-a419-abce-eae9-3e1331bed2f8', 'runtime-select', 'Hva er kjøretiden til Select i verste tilfelle med median av medianer i femmergrupper?', '$\Theta(n)$', 'Hva er kjøretiden til Select i verste tilfelle med median av medianer i femmergrupper og $n$ ulike nøkler?', '$\Theta(n)$'),
  ('4b72deba-7905-c466-1c8b-877779ca5f29', 'runtime-iterative-tree-search', 'Hva er kjøretiden til Iterative-Tree-Search i verste tilfelle i et binært søketre med høyde $h$?', '$\Theta(h+1)$', 'Hva er kjøretiden til Iterative-Tree-Search i verste tilfelle i et binært søketre med høyde $h$?', '$O(h)$'),
  ('74491084-9527-69c6-018c-b11be4086917', 'runtime-tree-minimum', 'Hva er kjøretiden til Tree-Minimum i verste tilfelle i et binært søketre med høyde $h$, fra roten?', '$\Theta(h+1)$', 'Hva er kjøretiden til Tree-Minimum i verste tilfelle i et binært søketre med høyde $h$, fra roten?', '$O(h)$'),
  ('5692d914-209b-002b-b2b8-8c66f5412ae9', 'runtime-tree-maximum', 'Hva er kjøretiden til Tree-Maximum i verste tilfelle i et binært søketre med høyde $h$, fra roten?', '$\Theta(h+1)$', 'Hva er kjøretiden til Tree-Maximum i verste tilfelle i et binært søketre med høyde $h$, fra roten?', '$O(h)$'),
  ('b28d081b-699d-95ac-45c9-9a7071917c4f', 'runtime-tree-successor', 'Hva er kjøretiden til Tree-Successor i verste tilfelle i et binært søketre med høyde $h$?', '$\Theta(h+1)$', 'Hva er kjøretiden til Tree-Successor i verste tilfelle i et binært søketre med høyde $h$?', '$O(h)$'),
  ('cfcdcd0f-c365-915f-b4b2-1f2402acd14d', 'runtime-tree-predecessor', 'Hva er kjøretiden til Tree-Predecessor i verste tilfelle i et binært søketre med høyde $h$?', '$\Theta(h+1)$', 'Hva er kjøretiden til Tree-Predecessor i verste tilfelle i et binært søketre med høyde $h$?', '$O(h)$'),
  ('de5d1c7e-c157-f251-515a-2f932a33c6e3', 'runtime-tree-insert', 'Hva er kjøretiden til Tree-Insert i verste tilfelle i et binært søketre med høyde $h$?', '$\Theta(h+1)$', 'Hva er kjøretiden til Tree-Insert i verste tilfelle i et binært søketre med høyde $h$?', '$O(h)$'),
  ('c5123bf9-e374-0f88-4d24-ae9c156dc9cd', 'runtime-tree-delete', 'Hva er kjøretiden til Tree-Delete i verste tilfelle med en gitt node i et binært søketre med høyde $h$?', '$\Theta(h+1)$', 'Hva er kjøretiden til Tree-Delete i verste tilfelle med en gitt node i et binært søketre med høyde $h$?', '$O(h)$'),
  ('f0948287-bfe7-1f35-6678-35e9f6adc910', 'runtime-lcs-length', 'Hva er kjøretiden til LCS-Length for sekvenser med lengde $m$ og $n$?', '$\Theta(mn)$', 'Hva er kjøretiden til LCS-Length for to ikke-tomme sekvenser med lengde $m$ og $n$?', '$\Theta(mn)$'),
  ('2a8596d8-1fe0-a712-a958-608f705aec3c', 'runtime-dijkstra-array', 'Hva er kjøretiden til Dijkstra i verste tilfelle med nabolister og lineært søk etter minste avstand blant gjenværende noder?', '$\Theta(V^2+E)$', 'Hva er kjøretiden til Dijkstra i verste tilfelle i en enkel graf med nabolister og lineært søk etter minste avstand blant gjenværende noder?', '$\Theta(V^2)$')
) AS correction (id, slug, old_question, old_answer, new_question, new_answer)
WHERE card.id = correction.id::uuid
  AND card.slug = correction.slug
  AND card.question = correction.old_question
  AND card.answer = correction.old_answer;

COMMIT;
