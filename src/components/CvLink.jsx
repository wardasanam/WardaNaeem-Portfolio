import { Download } from "lucide-react";
import { approvedCvs } from "../data/profile";
import { assetUrl } from "../utils/browser";

export default function CvLink({ lang, t }) {
  const file = approvedCvs[lang];
  return (
    <div className="cv-block">
      {file ? (
        <a className="button secondary" href={assetUrl(file)} download>
          <Download size={17} aria-hidden="true" />
          {t.cv}
        </a>
      ) : (
        <button
          className="button secondary"
          disabled
          aria-describedby="cv-status"
        >
          <Download size={17} aria-hidden="true" />
          {t.cv}
        </button>
      )}
      {!file && (
        <p id="cv-status" className="fine-print">
          {t.cvPending}
        </p>
      )}
    </div>
  );
}
