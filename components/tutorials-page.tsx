import { TutorialPlayer } from "@/components/tutorial-player";
import { siteConfig } from "@/lib/site-config";
import { siteCopy, type Locale } from "@/lib/site-copy";
import { getYouTubeVideoId } from "@/lib/youtube";
import workspaceImage from "@/public/ivenxr-app-demonstracao.jpeg";
import structureImage from "@/public/ivenxr-demo-estruturas.webp";

const lessonOrder = ["calibration", "project", "positioning", "tools"] as const;

export function TutorialsPage({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];
  const { tutorials } = copy;
  const lessons = lessonOrder.map(id => ({
    id,
    ...tutorials.lessons[id],
    videoId: getYouTubeVideoId(siteConfig.tutorialUrls[id]),
    cover: id === "positioning" ? structureImage : workspaceImage,
    imageAlt: id === "positioning" ? copy.features.items[1].imageAlt : copy.hero.imageAlt,
  }));

  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-22">
      <div className="site-container tutorial-container grid gap-5 pt-5 pb-12 sm:gap-6 sm:pt-7 sm:pb-16">
        <header className="grid max-w-2xl gap-2">
          <h1 className="page-title">{tutorials.heading}</h1>
          <p className="page-lead max-w-[60ch]">{tutorials.description}</p>
        </header>
        <TutorialPlayer copy={tutorials} lessons={lessons} />
      </div>
    </main>
  );
}
