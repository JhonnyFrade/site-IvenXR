"use client";

import Image, { type StaticImageData } from "next/image";
import { ArrowSquareOutIcon, PlayCircleIcon } from "@phosphor-icons/react/ssr";
import { useEffect, useRef, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Locale, siteCopy } from "@/lib/site-copy";

export type TutorialLesson = {
  id: string;
  title: string;
  description: string;
  cover: StaticImageData;
  imageAlt: string;
  videoId?: string;
};

type TutorialCopy = Pick<(typeof siteCopy)[Locale]["tutorials"], "playlist" | "play" | "watchOnYouTube" | "available" | "pending">;

export function TutorialPlayer({ lessons, copy }: { lessons: readonly TutorialLesson[]; copy: TutorialCopy }) {
  return (
    <Tabs defaultValue={(lessons.find(lesson => lesson.videoId) ?? lessons[0]).id} orientation="vertical" className="tutorial-workspace">
      <Card className="tutorial-playlist min-w-0 gap-3 p-4">
        <h2 id="tutorial-playlist-heading" className="text-sm font-medium">{copy.playlist}</h2>
        <TabsList aria-labelledby="tutorial-playlist-heading" className="grid grid-cols-2 lg:grid-cols-1">
          {lessons.map(({ id, title, videoId }, index) => (
            <TabsTrigger key={id} value={id}>
              <span aria-hidden="true" className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">{index + 1}</span>
              <span className="min-w-0">
                <span className="block text-sm leading-snug font-medium wrap-break-word">{title}</span>
                <span className="sr-only">{videoId ? copy.available : copy.pending}</span>
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
      </Card>

      {lessons.map(lesson => (
        <TabsContent key={lesson.id} value={lesson.id} className="tutorial-lesson">
          <Card className="gap-0 py-0">
            <LessonVideo lesson={lesson} copy={copy} />
            <CardContent className="grid gap-2 p-4 sm:p-5">
              <h2 className="text-xl font-semibold tracking-tight">{lesson.title}</h2>
              <p className="max-w-[62ch] text-base leading-relaxed text-muted-foreground">{lesson.description}</p>
              {lesson.videoId && (
                <a
                  href={`https://www.youtube.com/watch?v=${lesson.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "link", className: "w-fit px-0" })}
                >
                  <ArrowSquareOutIcon aria-hidden="true" className="size-4" />
                  {copy.watchOnYouTube}
                </a>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  );
}

function LessonVideo({ lesson, copy }: { lesson: TutorialLesson; copy: TutorialCopy }) {
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (playing) player.current?.focus();
  }, [playing]);

  if (playing && lesson.videoId) {
    return (
      <div className="tutorial-video">
        <iframe
          ref={player}
          title={lesson.title}
          src={`https://www.youtube-nocookie.com/embed/${lesson.videoId}?autoplay=1`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <div className="tutorial-video">
      <Image src={lesson.cover} alt={lesson.imageAlt} unoptimized />
      {lesson.videoId ? (
        <Button
          type="button"
          variant="ghost"
          onClick={() => setPlaying(true)}
          className="absolute inset-0 grid h-full w-full place-items-center bg-black/25 whitespace-normal hover:bg-black/40 focus-visible:ring-2 focus-visible:ring-inset"
        >
          <span className={buttonVariants({ size: "lg" })}>
            <PlayCircleIcon aria-hidden="true" className="size-6" />
            {copy.play}
          </span>
        </Button>
      ) : (
        <p className="absolute bottom-4 left-4 bg-black/90 px-3 py-2 text-sm font-medium text-white">{copy.pending}</p>
      )}
    </div>
  );
}
