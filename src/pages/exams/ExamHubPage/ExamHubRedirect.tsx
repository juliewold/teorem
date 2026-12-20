import { Navigate, useParams } from "react-router-dom";

// Gamle adresser for «Tidligere eksamener» og «Eksamenssimulering» går til eksamensoversikten.
export const ExamHubRedirect = () => {
  const { subjectId = "" } = useParams();
  return <Navigate to={`/fag/${subjectId}/eksamen`} replace />;
};
