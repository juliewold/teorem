import { videoProgressId } from "../../../services/progress/resourceProgressId";
import { SubjectPageHeader } from "../../../components/subjects/SubjectPageHeader/SubjectPageHeader";
import { useRememberLearning } from "../../../hooks/useRecentLearning";
import { Button } from "../../../components/ui/Button/Button";
import { Dialog, DialogActions } from "../../../components/ui/Dialog/Dialog";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import "./VideosPage.css";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import cookieImage from "../../../assets/cookie.png";
import {
  getVideosBySubject,
  type DatabaseVideo,
} from "../../../services/media/videosService";
import { ResourceProgress } from "../../../components/progress/ResourceProgress/ResourceProgress";
import {
  getYoutubeChoice,
  setYoutubeChoice,
  type YoutubeChoice,
} from "../../../services/media/youtubeConsent";

// Same colours as the subject cards (SubjectCard.css) in light mode, and the
// dark-mode accents from theme.css in dark mode, so hues don't shift between themes.
const TOPIC_TILE_PALETTE = [
  { soft: "var(--app-accent-soft)", text: "var(--app-accent)", dark: "var(--app-accent)" }, // purple
  { soft: "#fff0f5", text: "#db2777", dark: "#f59aca" }, // pink
  { soft: "#eefaf1", text: "#2f9e55", dark: "#86dc9c" }, // green
  { soft: "#eef6ff", text: "#2563eb", dark: "#8cbfff" }, // blue
  { soft: "#fff7ed", text: "#ea580c", dark: "#ffb478" }, // orange
  { soft: "#f0fdfa", text: "#0d9488", dark: "#7be1d5" }, // teal
  { soft: "#fff1f2", text: "#e11d48", dark: "#ff9db0" }, // red
  { soft: "#fefce8", text: "#ca8a04", dark: "#edd777" }, // yellow
];

type SubtopicGroup = {
  subtopic: string;
  subtopicOrder: number;
  videos: DatabaseVideo[];
};

type TopicGroup = {
  topic: string;
  topicOrder: number;
  subtopics: SubtopicGroup[];
};

export const VideosPage = () => {
  const { subjectId } = useParams();

  const [youtubeChoice, setYoutubeChoiceState] = useState<YoutubeChoice | null>(getYoutubeChoice);

  const decideYoutube = (choice: YoutubeChoice) => {
    setYoutubeChoice(choice);
    setYoutubeChoiceState(choice);
  };

  const [videos, setVideos] = useState<DatabaseVideo[]>([]);
  const [isLoadingVideos, setIsLoadingVideos] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  // The chosen topic lives in the URL (?tema=...), so a refresh or the browser back button keeps it.
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedVideoId = searchParams.get("video");
  useRememberLearning(subjectId, videos.find(video => video.id === selectedVideoId)?.title);
  const selectedTopic = searchParams.get("tema") ?? videos.find(video => video.id === selectedVideoId)?.topic ?? null;
  const setSelectedTopic = (topic: string | null) => {
    setSearchParams(topic ? { tema: topic } : {});
  };

  useEffect(() => {
    let cancelled = false;

    const loadVideos = async () => {
      if (!subjectId) {
        setVideos([]);
        setIsLoadingVideos(false);
        return;
      }

      setIsLoadingVideos(true);
      setErrorMessage("");

      try {
        const loadedVideos = await getVideosBySubject(subjectId);

        if (!cancelled) setVideos(loadedVideos);
      } catch (error) {
        console.error("Kunne ikke hente videoer:", error);
        if (!cancelled) setErrorMessage("Kunne ikke hente videoene.");
      } finally {
        if (!cancelled) setIsLoadingVideos(false);
      }
    };

    void loadVideos();
    return () => { cancelled = true; };
  }, [subjectId]);

  const groupedVideos = useMemo<TopicGroup[]>(() => {
    const topics = new Map<
      string,
      {
        topicOrder: number;
        subtopics: Map<
          string,
          {
            subtopicOrder: number;
            videos: DatabaseVideo[];
          }
        >;
      }
    >();

    videos.forEach((video) => {
      const topicGroup = topics.get(video.topic) ?? {
        topicOrder: video.topicOrder,
        subtopics: new Map(),
      };

      const subtopicGroup = topicGroup.subtopics.get(
        video.subtopic,
      ) ?? {
        subtopicOrder: video.subtopicOrder,
        videos: [],
      };

      subtopicGroup.videos.push(video);

      topicGroup.subtopics.set(
        video.subtopic,
        subtopicGroup,
      );

      topics.set(video.topic, topicGroup);
    });

    return Array.from(topics.entries())
      .map(([topic, topicGroup]) => ({
        topic,
        topicOrder: topicGroup.topicOrder,
        subtopics: Array.from(
          topicGroup.subtopics.entries(),
        )
          .map(([subtopic, subtopicGroup]) => ({
            subtopic,
            subtopicOrder: subtopicGroup.subtopicOrder,
            videos: [...subtopicGroup.videos].sort(
              (firstVideo, secondVideo) =>
                firstVideo.sortOrder - secondVideo.sortOrder,
            ),
          }))
          .sort((firstSubtopic, secondSubtopic) => {
            const orderComparison =
              firstSubtopic.subtopicOrder -
              secondSubtopic.subtopicOrder;

            if (orderComparison !== 0) {
              return orderComparison;
            }

            return firstSubtopic.subtopic.localeCompare(
              secondSubtopic.subtopic,
              "nb",
            );
          }),
      }))
      .sort((firstTopic, secondTopic) => {
        const orderComparison =
          firstTopic.topicOrder - secondTopic.topicOrder;

        if (orderComparison !== 0) {
          return orderComparison;
        }

        return firstTopic.topic.localeCompare(
          secondTopic.topic,
          "nb",
        );
      });
  }, [videos]);

  return (
    <main className="page-container">
      {youtubeChoice === null && (
        <Dialog title="Vise YouTube-videoer?" header="none" className="consent-dialog">
            <img src={cookieImage} alt="" className="consent-icon" width={72} height={72} />
            <h2>Vise YouTube-videoer?</h2>
            <p>
              Videoene på denne siden ligger på YouTube. Hvis du spiller dem av her, setter YouTube informasjonskapsler i
              nettleseren din og får IP-adressen din.
            </p>
            <p>Valget lagres i nettleseren din til du endrer det under Innstillinger.</p>
            <DialogActions>
              <Button variant="quiet" onClick={() => decideYoutube("declined")}>Nei, ikke vis</Button>
              <Button data-autofocus onClick={() => decideYoutube("granted")}>Ja, vis videoene</Button>
            </DialogActions>
        </Dialog>
      )}

      <SubjectPageHeader subjectId={subjectId} title="Videoer" />

      {isLoadingVideos && <LoadingPlaceholder label="Laster videoer..." />}

      {errorMessage && <p>{errorMessage}</p>}

      {!isLoadingVideos &&
        !errorMessage &&
        groupedVideos.length === 0 && (
          <p>Ingen videoer er lagt til ennå.</p>
        )}

      {!isLoadingVideos && !errorMessage && selectedTopic === null && (
        <div className="topic-overview">
          {groupedVideos.map((topicGroup, index) => {
            const videoCount = topicGroup.subtopics.reduce(
              (total, subtopicGroup) => total + subtopicGroup.videos.length,
              0,
            );

            return (
              <button
                key={topicGroup.topic}
                type="button"
                className="topic-tile"
                style={
                  {
                    "--tile-soft":
                      TOPIC_TILE_PALETTE[index % TOPIC_TILE_PALETTE.length].soft,
                    "--tile-text":
                      TOPIC_TILE_PALETTE[index % TOPIC_TILE_PALETTE.length].text,
                    "--tile-dark":
                      TOPIC_TILE_PALETTE[index % TOPIC_TILE_PALETTE.length].dark,
                  } as CSSProperties
                }
                onClick={() => setSelectedTopic(topicGroup.topic)}
              >
                <span className="topic-tile-title">{topicGroup.topic}</span>
                <span className="topic-tile-count">
                  {videoCount} {videoCount === 1 ? "video" : "videoer"}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {!isLoadingVideos && !errorMessage && selectedTopic !== null && (
        <div className="video-topics">
          {groupedVideos
            .filter((topicGroup) => topicGroup.topic === selectedTopic)
            .map((topicGroup) => (
            <section
              key={topicGroup.topic}
              className="video-topic-section"
            >
              <h2>{topicGroup.topic}</h2>

              {/* One grid per topic, so single-video subtopics share rows instead of each taking a full row. */}
              <div className="video-grid">
                {topicGroup.subtopics.flatMap((subtopicGroup) =>
                  subtopicGroup.videos.map((video) => (
                    <div
                      key={video.id}
                      className="ui-card video-card"
                    >
                      <p className="video-subtopic-label">{subtopicGroup.subtopic}</p>

                      {/* Nothing from YouTube is loaded unless the visitor has said yes. */}
                      {youtubeChoice === "granted" ? (
                        <iframe
                          className="video-player"
                          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                          title={video.title}
                          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <div className="video-consent">
                          <p>Videoen vises her når du har godtatt YouTube-videoer.</p>
                          <Button variant="quiet" size="small"
                            onClick={() => decideYoutube("granted")}
                          >
                            Godta og vis videoene
                          </Button>
                          <a
                            href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Åpne på YouTube
                          </a>
                        </div>
                      )}

                      <h4>{video.title}</h4>

                      <ResourceProgress
                        resourceId={videoProgressId(subjectId, video.youtubeId)}
                        resourceType="sett"
                      />
                    </div>
                  )),
                )}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
};