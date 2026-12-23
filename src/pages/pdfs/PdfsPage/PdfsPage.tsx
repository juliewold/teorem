import { pdfProgressId } from "../../../services/progress/resourceProgressId";
import { SubjectPageHeader } from "../../../components/subjects/SubjectPageHeader/SubjectPageHeader";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { ProgressLoadError } from "../../../components/progress/ProgressLoadError/ProgressLoadError";
import { Alert } from "../../../components/ui/Alert/Alert";
import "./PdfsPage.css";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Heart } from "lucide-react";
import { getPdfsBySubject, type DatabasePdf } from "../../../services/media/pdfsService";
import { lectureNumberLabel, pdfTitleAddsToTopic } from "../../../services/subjects/curriculumContent";
import { loadLectureSequence } from "../../../services/subjects/lectureSequenceService";
import { useFavorites } from "../../../hooks/useFavorites";
import { useProgress } from "../../../hooks/useProgress";
import { RatingStars } from "../../../components/common/RatingStars/RatingStars";

const categories = [
  {
    id: "forelesninger",
    title: "Forelesningsnotater",
  },
  {
    id: "presentasjoner",
    title: "Presentasjonsnotater",
  },
  {
    id: "pensum",
    title: "Pensum",
  },
  {
    id: "formler",
    title: "Formelark",
  },
];

function groupByFolder(pdfs: DatabasePdf[], field: "topicId" | "subtopicId") {
  const folders = new Map<string, DatabasePdf[]>();
  for (const pdf of pdfs) {
    const id = pdf[field];
    if (!id) continue;

    const folder = folders.get(id);
    if (folder) folder.push(pdf);
    else folders.set(id, [pdf]);
  }
  return folders;
}

export const PdfsPage = () => {
  const { subjectId } = useParams();

  const [pdfs, setPdfs] = useState<DatabasePdf[]>([]);
  const [isLoadingPdfs, setIsLoadingPdfs] = useState(true);
  const [pdfError, setPdfError] = useState("");
  // Lecture PDFs by id, with their number, topic and place in the lecture order.
  const [lectures, setLectures] = useState<Map<string, { index: number; number: string; title?: string }>>(new Map());

  const { isFavorite, toggleFavorite, isLoadingFavorites, favoritesFailed, favoriteSaveFailed } = useFavorites();

  const { getProgress, isLoadingProgress, progressFailed, reloadProgress } = useProgress();

  useEffect(() => {
    let cancelled = false;

    const loadPdfs = async () => {
      if (!subjectId) {
        setPdfs([]);
        setIsLoadingPdfs(false);
        return;
      }

      setIsLoadingPdfs(true);
      setPdfError("");

      try {
        const loadedPdfs = await getPdfsBySubject(subjectId);
        if (!cancelled) setPdfs(loadedPdfs);
      } catch (error) {
        console.error("Kunne ikke hente PDF-er:", error);
        if (!cancelled) setPdfError("Kunne ikke hente PDF-ene.");
      } finally {
        if (!cancelled) setIsLoadingPdfs(false);
      }
    };

    void loadPdfs();
    return () => { cancelled = true; };
  }, [subjectId]);

  useEffect(() => {
    if (!subjectId) return;

    let cancelled = false;

    // Titles and order come from the subject's lectures; without them the cards keep their PDF titles.
    loadLectureSequence(subjectId)
      .then((sequence) => {
        if (cancelled) return;

        setLectures(
          new Map(
            sequence.map(({ pdf, number, title }, index) => [pdf.id, { index, number, title }]),
          ),
        );
      })
      .catch((error) => {
        console.error("Kunne ikke hente forelesningene:", error);
      });

    return () => {
      cancelled = true;
    };
  }, [subjectId]);

  const renderPdfCard = (pdf: DatabasePdf) => {
    const resourceId = pdfProgressId(subjectId, pdf.id);

    const favoriteId = `${subjectId}-database-${pdf.id}`;

    const pdfUrl = `/fag/${subjectId}/pdfs/${pdf.id}`;

    const { completed, rating } = getProgress(
      resourceId,
      "resource",
    );

    const favorite = isFavorite(favoriteId, "pdf");

    const lecture = lectures.get(pdf.id);

    return (
      <article className="pdf-card-wrapper" key={pdf.id}>
        <Link to={pdfUrl} className="ui-card pdf-card">
          <span className="pdf-icon">📄</span>

          <div className="pdf-card-content">
            {lecture?.title ? (
              <>
                <span className="pdf-lecture-number">
                  {lectureNumberLabel(lecture.number)}
                </span>

                <h3>{lecture.title}</h3>

                {pdfTitleAddsToTopic(pdf.title, lecture.title) && <span className="pdf-card-file">{pdf.title}</span>}
              </>
            ) : (
              <h3>{pdf.title}</h3>
            )}

            {!isLoadingProgress && !progressFailed && (
              <div className="pdf-progress-preview">
                <span>{completed ? "✓ Lest" : "Ikke lest"}</span>

                <RatingStars value={rating} className="pdf-rating" />
              </div>
            )}
          </div>
        </Link>

        <button
          type="button"
          className={`favorite-button ${
            favorite ? "is-favorite" : ""
          }`}
          aria-label={
            favorite
              ? "Fjern fra favoritter"
              : "Legg til i favoritter"
          }
          disabled={isLoadingFavorites || favoritesFailed}
          onClick={() =>
            toggleFavorite({
              id: favoriteId,
              title: pdf.title,
              subject: subjectId?.toUpperCase(),
              type: "pdf",
              url: pdfUrl,
            })
          }
        >
          <Heart
            size={22}
            fill={favorite ? "currentColor" : "transparent"}
            strokeWidth={2}
          />
        </button>
      </article>
    );
  };

  const renderPdfGrid = (items: DatabasePdf[]) =>
    items.length > 0 && <div className="pdf-grid">{items.map(renderPdfCard)}</div>;

  return (
    <main className="page-container">

      <SubjectPageHeader subjectId={subjectId} title="Forelesningsnotater" />

      {(isLoadingProgress || isLoadingPdfs) && <LoadingPlaceholder label="Laster PDF-er..." />}

      {pdfError && <p>{pdfError}</p>}

      {progressFailed && <ProgressLoadError onRetry={reloadProgress} />}

      {favoriteSaveFailed && <Alert>Kunne ikke lagre favoritten. Prøv igjen.</Alert>}

      {!isLoadingPdfs && !pdfError && pdfs.length === 0 && (
        <p>Ingen PDF-er er lagt til ennå.</p>
      )}

      {!isLoadingPdfs &&
        !pdfError &&
        categories.map((category) => {
          // Lectures follow the pensum; PDFs outside it keep their upload order after them.
          const position = (pdf: DatabasePdf) => lectures.get(pdf.id)?.index ?? Number.MAX_SAFE_INTEGER;
          const categoryPdfs = pdfs
            .filter((pdf) => pdf.category === category.id)
            .sort((a, b) => position(a) - position(b));

          if (categoryPdfs.length === 0) {
            return null;
          }

          return (
            <section key={category.id} className="pdf-category-section">
              <h2>{category.title}</h2>

              {renderPdfGrid(categoryPdfs.filter((pdf) => !pdf.topicId))}
              {Array.from(groupByFolder(categoryPdfs, "topicId"), ([topicId, topicPdfs]) => (
                <section key={topicId} className="pdf-folder">
                  <h3>{topicPdfs[0].topicName ?? "Tema"}</h3>
                  {renderPdfGrid(topicPdfs.filter((pdf) => !pdf.subtopicId))}
                  {Array.from(groupByFolder(topicPdfs, "subtopicId"), ([subtopicId, subtopicPdfs]) => (
                    <section key={subtopicId} className="pdf-folder">
                      <h4>{subtopicPdfs[0].subtopicName ?? "Undertema"}</h4>
                      {renderPdfGrid(subtopicPdfs)}
                    </section>
                  ))}
                </section>
              ))}
            </section>
          );
        })}
    </main>
  );
};
