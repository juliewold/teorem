// Metadata for existing TDT4120 cards. The list follows the course lecture order.
import type { FlashcardPriority } from "../../../services/study/flashcardPracticeOrder";
import type { FlashcardStudyInfo } from "../../../services/study/flashcardTopics.ts";
import { COURSE_LECTURES } from "../../../data/tdt4120-forelesninger/lectureIndex.ts";
import { theoryCards } from "./tdt4120TheoryCards.ts";

export const runtimeStudyPlan = [
  // Forelesning 1
  ["17921968-c905-4030-b1f3-271e83c8a2f6", "1", "core"], // insertion-best
  ["dd3a3f0d-18fc-02ae-4341-27719ef838c1", "1", "core"], // insertion-average
  ["73e6b735-9ba7-6a9c-3c8a-2d7e64b036cb", "1", "core"], // insertion-worst
  // Forelesning 2a
  ["314e2a22-d5b0-bea6-c123-1fb8936d2427", "2a", "extended"], // array-access
  ["b8012f90-b432-e5e5-4727-40f3a28bf49c", "2a", "extended"], // push
  ["aee5d658-d18f-1584-d004-ffdf6f9bca14", "2a", "extended"], // pop
  ["9fa5ef07-d940-0318-9004-285a39e7320a", "2a", "extended"], // enqueue
  ["1a686975-66e1-fda3-5acd-94ce98104bb6", "2a", "extended"], // dequeue
  ["2938cdeb-f2bb-b38b-b199-1126893b4899", "2a", "extended"], // list-search
  ["3856daa2-8de0-c6aa-caa9-6974f8c3a0cb", "2a", "advanced"], // list-prepend
  ["c876a07a-69c5-1655-69f7-85c1678150fc", "2a", "advanced"], // list-insert
  ["9730cbdf-bf52-df73-ca0a-c69e19fcced8", "2a", "extended"], // list-delete-double
  ["14d98b09-1b5b-3105-d030-7d799e013ce1", "2a", "advanced"], // list-delete-single
  ["b383e281-af7b-160a-1005-5dfce687fce3", "2a", "advanced"], // direct-address-search
  ["fc82b1fc-50c2-fcd3-9741-dab411334836", "2a", "advanced"], // direct-address-insert
  ["a21153cb-d961-e67e-a6eb-555367e27856", "2a", "advanced"], // direct-address-delete
  ["d49e7013-8fff-02d4-1821-2899b224d735", "2a", "advanced"], // hash-insert
  ["289dbf21-f92b-8d3c-66c5-d838c44fa7e2", "2a", "extended"], // hash-search-expected
  ["01a37cc9-b009-3405-1763-a3cc0b3f556c", "2a", "extended"], // hash-search-worst
  ["929f2872-4a8e-abbe-e122-b147160142e4", "2a", "advanced"], // hash-delete
  ["1b7a012c-8b4b-4ba0-2743-e07a540cee2c", "2a", "advanced"], // perfect-hash
  ["0bfe7726-2169-10a4-de3c-46d04e1d98aa", "2a", "extended"], // table-insert-amortized
  ["3f19b51f-8fbe-4f26-3ce9-d18a3aab34cf", "2a", "extended"], // table-insert-worst
  ["5a53ad2a-2dc8-ce63-4aea-e4257f9377de", "2a", "advanced"], // multipop
  ["32286087-6a9a-a5a5-401b-8969107d51b2", "2a", "extended"], // stack-amortized
  ["36de6b3b-083c-e067-aa3d-4d630a2d8485", "2a", "advanced"], // stack-empty
  ["396c2dda-fc19-4518-e04e-9f66c59d10eb", "2a", "advanced"], // rolling-hash
  // Forelesning 2b
  ["7c1b47ad-37ff-1713-1bf1-4e3b8fc237e5", "2b", "advanced"], // is-sorted-best
  ["65d644e4-f73e-a4cc-000d-5ac92b280156", "2b", "advanced"], // is-sorted-worst
  ["61229237-5d17-9de3-339e-214d5f842424", "2b", "advanced"], // sorts
  // Forelesning 3
  ["8ac06703-9eb9-8623-3774-56728966a8cc", "3", "core"], // bisect
  ["c7924cf9-8b73-66bd-a0dd-0f6884cbd8e8", "3", "extended"], // bisect-prime
  ["ef8401f6-e6ab-d367-4979-dbcae29f5288", "3", "core"], // merge
  ["e3360a1c-467c-9fb5-ff8a-8e634a270258", "3", "core"], // merge-sort
  ["f5a488b0-7023-7bce-f0eb-50154fab2406", "3", "core"], // partition
  ["8a638bb3-fa0c-de05-deb2-3bed5c922b7d", "3", "core"], // quicksort-best
  ["3ed6d4df-9560-f573-4ffb-bfaad3318594", "3", "core"], // quicksort-average
  ["daa1b441-ddd3-256c-3a5d-48dd516173a8", "3", "core"], // quicksort-worst
  ["5bc444d1-8077-c26d-12bf-e60a45aafd6a", "3", "extended"], // randomized-partition
  ["f3483504-78f3-c93e-e63d-c2cfd949bf5d", "3", "core"], // randomized-quicksort-expected
  ["723b54eb-822b-db91-e6b3-9419068ebc70", "3", "extended"], // randomized-quicksort-worst
  ["e82c3c0d-4624-debb-5dda-380ed45e83d6", "3", "extended"], // bisect-best
  ["954dbc91-e3d1-e80b-15b7-4392fe2a73e8", "3", "advanced"], // bisect-prime-best
  // Forelesning 4
  ["77edd698-e9b8-296d-56d1-6c8e7c475499", "4", "core"], // comparison-sort-lower
  ["2b4cfa3b-7249-fd79-05a4-390cb5a58bb8", "4", "core"], // counting-sort
  ["c99be253-615b-5e06-63c2-57e85c312cda", "4", "core"], // radix-sort
  ["d4aeebef-6c61-9fce-7a77-b3057b737a7d", "4", "core"], // bucket-sort-average
  ["2835fd54-d6d5-cca9-7190-9938e358dcb8", "4", "extended"], // bucket-sort-worst
  ["b370e66c-ad30-dca0-575a-b0f5a6765f47", "4", "core"], // randomized-select-expected
  ["eb7281a8-6643-db24-eb13-67b039d233d4", "4", "extended"], // randomized-select-worst
  ["be10cf45-a419-abce-eae9-3e1331bed2f8", "4", "core"], // select
  ["45523d3d-74b5-b024-d8a4-322c5c5f1c7a", "4", "extended"], // select-smallest
  ["8471e560-4f72-2155-c4b1-3e96ab742f49", "4", "advanced"], // partition-around
  // Forelesning 5
  ["1884a65b-4b93-7448-3f08-b0b60839c2a3", "5", "advanced"], // parent
  ["aaea6bcc-2c36-1b82-b372-c4493b4113e3", "5", "advanced"], // left
  ["a9a60f81-9498-7a66-d879-cc0394f1d1fc", "5", "advanced"], // right
  ["4e5cd142-6052-d05d-5af0-add7795d6adc", "5", "extended"], // max-heapify-best
  ["8463e3e4-1bf6-f4cc-7d2d-d775d14f113c", "5", "core"], // max-heapify-worst
  ["80fd69ca-61c3-391b-73fb-b8fe0e3358c1", "5", "extended"], // min-heapify
  ["88ab5a88-6304-b33b-9570-358f4d8242ce", "5", "core"], // build-max-heap
  ["e64932c8-297c-afb4-68e0-6ae0d64bfebe", "5", "extended"], // build-min-heap
  ["546c5d54-1308-de4b-bbb6-747634e6010d", "5", "extended"], // heap-sort-best
  ["9f4984e0-3589-1770-7875-8fac8ef1cade", "5", "core"], // heap-sort-worst
  ["4f618177-f02c-ce60-b9b0-20fa47726a06", "5", "extended"], // heap-sort-average
  ["d5e28d08-a031-30f0-f842-9170f0a078e0", "5", "extended"], // max-heap-maximum
  ["4c1c61ee-72c9-f1d8-7757-242bb2a46077", "5", "advanced"], // min-heap-minimum
  ["59bdae9d-3d9b-4b6b-48ec-2af348649bd2", "5", "core"], // max-heap-insert
  ["81d5ec7f-907a-f80f-920a-8272318a1e71", "5", "extended"], // min-heap-insert
  ["1adcfc86-7a75-3bc9-fc0d-f24f9c9043eb", "5", "core"], // max-heap-extract
  ["83fff740-d744-634a-52f3-8c3c215fbd29", "5", "extended"], // min-heap-extract
  ["6c53b6e7-e1c9-024c-6929-d5ac8065f86c", "5", "core"], // max-heap-increase
  ["ef84ea31-5525-8f8a-63c5-18190a7dd349", "5", "extended"], // min-heap-decrease
  ["c58744ec-694e-1aac-0789-aa06a6557c4a", "5", "core"], // inorder-tree-walk
  ["6443e19b-9e2a-6228-9bf1-5084a7be0cd6", "5", "extended"], // tree-search-best
  ["2b1d62d3-9491-0234-2002-88d18e8ac39e", "5", "core"], // tree-search-worst
  ["4b72deba-7905-c466-1c8b-877779ca5f29", "5", "extended"], // iterative-tree-search
  ["74491084-9527-69c6-018c-b11be4086917", "5", "extended"], // tree-minimum
  ["5692d914-209b-002b-b2b8-8c66f5412ae9", "5", "extended"], // tree-maximum
  ["b28d081b-699d-95ac-45c9-9a7071917c4f", "5", "extended"], // tree-successor
  ["cfcdcd0f-c365-915f-b4b2-1f2402acd14d", "5", "advanced"], // tree-predecessor
  ["de5d1c7e-c157-f251-515a-2f932a33c6e3", "5", "core"], // tree-insert
  ["4d7a053a-e62c-beda-d131-f3e518ff8364", "5", "advanced"], // transplant
  ["c5123bf9-e374-0f88-4d24-ae9c156dc9cd", "5", "extended"], // tree-delete
  ["17935a68-ca58-5123-f37c-510b7817da76", "5", "extended"], // random-bst-search
  ["3694138f-9391-2048-8738-7a49546701c0", "5", "advanced"], // heap-selection-sort
  ["f83b79e7-c518-8d43-4a4b-8418a61596cc", "5", "advanced"], // tree-insert-expected
  ["8e5fcf8b-4c16-4876-273f-efeebdc7de16", "5", "extended"], // bst-height-search
  ["7030f187-8fc8-9e71-191e-fc6e9416715c", "5", "extended"], // rooted-tree-children
  // Forelesning 6
  ["05bea944-2571-0bb5-2603-8f3af03a6898", "6", "core"], // cut-rod
  ["049714a6-6004-6536-56b3-743eaf883d8e", "6", "core"], // memoized-cut-rod
  ["002fa3dd-568c-83d8-bafc-4982be8f4519", "6", "core"], // bottom-up-cut-rod
  ["05d3658f-6482-b5eb-c494-1581e83a09db", "6", "extended"], // extended-bottom-up-cut-rod
  ["e316c1b6-a83e-6fd9-b53b-0a877f81c653", "6", "advanced"], // print-cut-rod-solution
  ["9e74d8f3-73c4-29df-e8cb-c9a6d70f789e", "6", "advanced"], // rod-reconstruction
  ["f0948287-bfe7-1f35-6678-35e9f6adc910", "6", "core"], // lcs-length
  ["e0a49032-faaa-2454-e40a-f4cdcce0d380", "6", "extended"], // print-lcs
  ["37dfec85-c0ce-360f-a153-0dd2c7b9c620", "6", "core"], // knapsack-recursive
  ["5a30c18d-c350-7d38-ca53-d479a3a79a58", "6", "extended"], // knapsack-memoized
  ["528509d8-318e-bb7c-320e-451d7b786329", "6", "core"], // knapsack-bottom-up
  ["9cfb0c0b-fa6b-bedb-45c1-559aee0062d5", "6", "extended"], // knapsack-reconstruct
  // Forelesning 7
  ["f431aef9-74cc-f216-64ee-c9a1a1764bd7", "7", "extended"], // recursive-activity-selector
  ["acf8a97c-3f7c-a731-e5ec-7674b2e87656", "7", "core"], // greedy-activity-selector
  ["8bd823bd-1534-2307-1ff3-119b98fdc4d6", "7", "core"], // activity-sort
  ["b6b938ad-221e-a01e-96be-45b8b764454a", "7", "core"], // fractional-knapsack
  ["2d0582f0-4094-ab1d-8224-415536ddd4e0", "7", "core"], // huffman
  ["e8a424f5-9675-a34e-fd5d-d069f7f204f8", "7", "extended"], // decode-pfc
  // Forelesning 8
  ["992d488f-fc1c-16bc-560c-0cb98dfabc89", "8", "extended"], // adjacency-list-edge
  ["e7ef9f9d-baa0-6981-145b-cf8edc14258a", "8", "extended"], // adjacency-matrix-edge
  ["21dd3255-8405-5317-5743-88439753fb59", "8", "core"], // bfs-list
  ["1adc21d2-4db8-3976-2183-f54c49095e93", "8", "extended"], // bfs-matrix
  ["8434cb29-ca5d-8dbd-efe5-c2f7b566b7ee", "8", "core"], // dfs-list
  ["f63dbb45-293c-ba03-99ee-b7c5a8f8d3e1", "8", "extended"], // dfs-matrix
  ["a60c6ec6-211e-1bc9-1c49-5b18c203c724", "8", "extended"], // dfs-visit
  ["6a472ce3-d9c8-413c-2c2b-81ae39795229", "8", "extended"], // print-path
  ["df3ffee5-0bcb-665f-00c9-94f0ee1c90f5", "8", "core"], // topological-sort
  ["71185ebd-6706-d969-13c5-3b99ae7c2e81", "8", "core"], // strongly-connected-components
  ["c993910c-44f3-cbe5-c91d-7d432ccc46d4", "8", "extended"], // graph-traversal-heap
  ["01503a39-62f9-02d2-c929-17d5ecb9ec1c", "8", "extended"], // dfs-stack
  ["2b4fe149-4243-58b8-317a-965e8ecc7c69", "8", "extended"], // bfs-list-best
  // Forelesning 9
  ["cccda9b9-a843-4473-ebe6-4ffe306b88e6", "9", "extended"], // make-set
  ["e27dc102-2084-584c-8743-84611e819c6e", "9", "advanced"], // link
  ["7ed6278c-5beb-bbd0-885f-fcf2862dd4d8", "9", "core"], // find-set-amortized
  ["31f5daff-f51f-84e3-63e4-407463413194", "9", "core"], // union-amortized
  ["911323fb-78b5-52ee-8625-a93e70b8b0f8", "9", "advanced"], // find-set-worst
  ["95b8e608-5147-f857-c47b-52fbb612435e", "9", "advanced"], // same-component
  ["967a6281-1f95-3801-1cc4-becc56b36d78", "9", "extended"], // connected-components
  ["084c5cff-0c1e-b942-292a-0df0311d8eb7", "9", "core"], // kruskal
  ["463e0c9c-1763-fb53-9482-8f15d42f8ebe", "9", "core"], // prim-binary
  ["170ecca1-3cce-a222-2095-ec4bbd6b2621", "9", "core"], // prim-fibonacci
  ["18c5ddad-f020-a2d7-b172-892270214cb0", "9", "extended"], // prim-matrix
  // Forelesning 10
  ["283ce879-7aee-8ce8-8ae9-3437116e4771", "10", "advanced"], // init-single-source
  ["78a620e8-69ca-be47-4917-b6aa2a88defc", "10", "core"], // relax
  ["6698fa7f-32b7-a718-6278-b39babba12de", "10", "core"], // bellman-ford
  ["f29b876b-e41f-ca47-cf35-27596174ff36", "10", "core"], // dag-shortest-paths
  ["2a8596d8-1fe0-a712-a958-608f705aec3c", "10", "extended"], // dijkstra-array
  ["fbb75be8-4e27-2462-e89d-c78c39b6f61f", "10", "core"], // dijkstra-binary
  ["030a9e2d-7524-355e-140c-52667a49265f", "10", "core"], // dijkstra-fibonacci
  ["092902cd-7078-7412-c867-00150f76a429", "10", "extended"], // dijkstra-binary-reachable
  // Forelesning 11
  ["f7a55eaa-bd74-5637-bf97-46b84ab095f6", "11", "extended"], // all-pairs-bfs
  ["3095d8ce-dbce-b25a-f427-dbb81b8bcdf0", "11", "core"], // floyd-warshall
  ["df9da6a2-9294-ad35-1c69-b70f21f9da62", "11", "core"], // transitive-closure
  ["51b60b0d-7026-6673-1b01-e6958d356746", "11", "extended"], // print-all-pairs
  // Forelesning 12
  ["6c49fe16-e262-e7f1-5828-cb0c5af6840c", "12", "core"], // residual-network
  ["574d6c5c-a35c-a32f-8938-aa003ac66e0b", "12", "core"], // augmenting-path
  ["5fe20174-3581-ab2f-cfca-1f6943fe4d9f", "12", "core"], // ford-fulkerson
  ["bb4b996e-c89d-b007-7577-ba2affeff589", "12", "core"], // edmonds-karp
  ["5fd17988-8d49-0261-4dc5-8634012f9602", "12", "extended"], // min-cut
  ["5adbd8c9-c85d-688c-15b7-adcde64aeb99", "12", "core"], // bipartite-matching
  ["4daedb11-0246-954f-e6e2-4f123d0a2caf", "12", "advanced"], // ford-fulkerson-rational
  // Forelesning 13
  ["80271590-18a9-4439-0d01-a75932e34c40", "13", "core"], // verify-short-path
  ["0bb4c9c4-5fee-be35-8fa5-d06e8774fe68", "13", "extended"], // find-shortest-path
  ["10b79db8-8069-d64a-9dbf-7e739b1b120e", "13", "advanced"], // verify-long-path
  ["1c6e2226-2ecb-0d64-f3c1-957789eafbad", "13", "advanced"], // weighted-threshold-search
  ["0b68481b-f69b-a319-33a5-ea7f7081860d", "13", "core"], // np-reduction-direction
  ["1a765deb-6291-8473-bb76-63c344b1a8a9", "13", "core"], // np-complete-definition
  ["3b7a95e9-602b-25d4-4c5a-bc09c0fd7e04", "13", "core"], // p-equals-np-consequence
  ["2fdcebe9-602c-790a-2ce8-87a0d3ce2794", "13", "core"], // cook-levin-idea
  // Forelesning 14
  ["d23c93bd-d14d-3a55-90dc-6af57659152e", "14", "extended"], // verify-clique
  ["a7299bbe-3452-2703-9584-d8a37870943c", "14", "extended"], // verify-vertex-cover
  ["0f2e9df3-2f6a-47ed-d160-f31d6f2b7fab", "14", "extended"], // verify-ham-cycle
  ["ab95b2f3-f8f0-8f0f-75ec-6e7dc1d77f2e", "14", "extended"], // verify-tsp
  ["2467ec18-221d-80fa-fd17-deb61f152e26", "14", "extended"], // verify-circuit-sat
  ["c8f563b5-c693-4815-d5ca-402d91f1e699", "14", "extended"], // verify-sat
  ["e18e2595-b12f-cc70-625c-3f0058250e77", "14", "extended"], // verify-3cnf-sat
  ["a1889472-5251-3459-8d1e-dbbf70384d72", "14", "advanced"], // verify-subset-sum
  ["dfbca807-922c-f355-e888-a9c30bb61d14", "14", "core"], // subset-sum-table
] as const satisfies readonly (readonly [string, string, FlashcardPriority])[];

// The 2026 practice set keeps the legacy card IDs and ratings in the database.
const outsideCurriculum = new Set<string>([
  "d23c93bd-d14d-3a55-90dc-6af57659152e", // verify-clique
  "a7299bbe-3452-2703-9584-d8a37870943c", // verify-vertex-cover
  "0f2e9df3-2f6a-47ed-d160-f31d6f2b7fab", // verify-ham-cycle
  "ab95b2f3-f8f0-8f0f-75ec-6e7dc1d77f2e", // verify-tsp
  "2467ec18-221d-80fa-fd17-deb61f152e26", // verify-circuit-sat
  "c8f563b5-c693-4815-d5ca-402d91f1e699", // verify-sat
  "e18e2595-b12f-cc70-625c-3f0058250e77", // verify-3cnf-sat
  "a1889472-5251-3459-8d1e-dbbf70384d72", // verify-subset-sum
]);

const studyPlan = [
  ...runtimeStudyPlan.filter(([id, lecture]) => lecture !== "2a" && lecture !== "2b" && !outsideCurriculum.has(id)),
  ...theoryCards.map(({ id, lecture, priority }) => [id, lecture, priority] as const),
].sort((first, second) => Number(first[1]) - Number(second[1])); // Curriculum order across both kinds.

export const activeTdt4120CardIds = studyPlan.map(([id]): string => id);

// Only these are hidden, so cards created later in flashcard admin show up without a code change.
// The subject configuration loads this set on demand (see src/subjects/tdt4120/subject.ts).
export const inactiveTdt4120CardIds: ReadonlySet<string> = new Set<string>(
  runtimeStudyPlan.map(([id]): string => id).filter((id) => !activeTdt4120CardIds.includes(id)),
);

// What the flashcard pages need to order the seeded cards: the tema (the lecture's title) and the place in the study plan.
// The subject configuration loads it on demand (flashcardStudy), so the shared flashcard code does not import this file.
export const tdt4120StudyInfo: ReadonlyMap<string, FlashcardStudyInfo> = new Map(
  studyPlan.map(([id, lecture], rank) => [id as string, {
    lecture,
    lectureTitle: COURSE_LECTURES.find(({ no }) => no === lecture)?.title,
    rank,
  }] as const),
);
