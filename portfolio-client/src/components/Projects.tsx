import { useEffect, useRef, useState } from "react";
import { fetchProjects, parseApiError } from "../lib/api";
import type { Project } from "../data/projects";
import { cloudinaryUrl } from "../lib/cloudinary";
import { ArrowRight, X } from "lucide-react";
import { Button } from "./ui/button";

const WIDTHS = [400, 800, 1200];

function ProjectImage({
  project,
  onImageClick,
}: {
  project: Project;
  onImageClick: (project: Project) => void;
}) {
  const image = project.image;
  const src = image ? cloudinaryUrl(image, 800) : null;

  if (!src || !image) {
    // Placeholder until you add a Cloudinary image
    return (
      <div className="flex aspect-video w-full items-center justify-center bg-linear-to-br from-neutral-800 to-neutral-900">
        <span className="font-heading text-5xl font-bold text-accent/60">
          {project.title.charAt(0)}
        </span>
      </div>
    );
  }

  const srcSet = WIDTHS.map((width) => {
    const url = cloudinaryUrl(image, width);
    return url ? `${url} ${width}w` : null;
  })
    .filter((source): source is string => source !== null)
    .join(", ");

  return (
    <button
      type="button"
      onClick={() => onImageClick(project)}
      aria-label={`View ${project.title} project image`}
      className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden bg-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <img
        src={src}
        srcSet={srcSet}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        width={800}
        height={450}
        loading="lazy"
        decoding="async"
        alt={`${project.title} screenshot`}
        className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-black/0 text-sm font-medium text-white opacity-0 transition-[opacity,background-color] group-hover:bg-black/35 group-hover:opacity-100 group-focus-visible:bg-black/35 group-focus-visible:opacity-100">
        View image
      </span>
    </button>
  );
}

function ProjectCard({
  project,
  onImageClick,
}: {
  project: Project;
  onImageClick: (project: Project) => void;
}) {
  return (
    <article className="grid overflow-hidden rounded-xl border border-white/10 bg-background shadow-xl shadow-black/10 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <ProjectImage project={project} onImageClick={onImageClick} />
      <div className="flex flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          {project.industry}
        </p>
        <h3 className="mt-2 font-heading text-xl font-bold text-foreground">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground">{project.description}</p>

        <ul className="mt-4 flex flex-wrap justify-center gap-2">
          {project.tech.map((item) => (
            <li key={item} className="rounded-full bg-black/3 border border-black/8 px-3 py-1 text-xs text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>

        {project.liveUrl && (
          <div className="mt-5 flex justify-center">
            <Button
              render={
                <a href={project.liveUrl} target="_blank" rel="noreferrer" />
              }
              nativeButton={false}
              variant="default"
              size="lg"
            >
              View Website <ArrowRight />
            </Button>
          </div>
        )}
      </div>
    </article>
  )
}

function ProjectCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="project-card-skeleton grid overflow-hidden rounded-xl border border-border/40 bg-background shadow-xl shadow-black/10 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
    >
      <div className="aspect-video w-full bg-muted/60" />
      <div className="flex flex-col p-5 sm:p-6">
        <div className="h-3 w-40 rounded-full bg-muted/80" />
        <div className="mt-4 h-6 w-3/4 rounded-md bg-muted/80" />
        <div className="mt-4 h-3 w-full rounded-full bg-muted/60" />
        <div className="mt-2 h-3 w-5/6 rounded-full bg-muted/60" />
        <div className="mt-5 flex flex-wrap gap-2">
          <div className="h-6 w-16 rounded-full bg-muted/70" />
          <div className="h-6 w-20 rounded-full bg-muted/70" />
          <div className="h-6 w-14 rounded-full bg-muted/70" />
        </div>
        <div className="mt-5 flex justify-center">
          <div className="h-9 w-36 rounded-xl bg-muted/80" />
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const imageDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchProjects(controller.signal)
      .then(setProjects)
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setErrorMessage(parseApiError(error).message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [retryCount]);

  useEffect(() => {
    const dialog = imageDialogRef.current;
    if (!dialog) return;

    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  return (
    <section
      id="projects"
      aria-busy={loading}
      className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-center bg-[#F6F5F1]/40 px-5 py-16 text-[#18252D] sm:px-[clamp(1rem,11.46vw,200px)] sm:py-20"
    >
      <p className="mb-5 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary/20">
        <span aria-hidden="true" className="size-2 rounded-full bg-primary/20" />
        work
      </p>
      <h2 className="font-sans text-[clamp(2.35rem,6.5vw,3.5rem)] text-pretty text-3xl font-black tracking-tighter text-foreground lg:text-center lg:text-5xl xl:text-6xl">Featured Projects</h2>
      <p className="mt-2 text-muted-foreground">A few things I have built.</p>
      {loading ? (
        <div
          role="status"
          className="mx-auto mt-10 flex w-full max-w-4xl flex-col gap-6"
        >
          <span className="sr-only">Loading projects</span>
          {[0, 1, 2].map((card) => (
            <ProjectCardSkeleton key={card} />
          ))}
        </div>
      ) : errorMessage ? (
        <div role="alert" className="mt-10">
          <p className="text-neutral-400">{errorMessage}</p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setErrorMessage(null);
              setRetryCount((count) => count + 1);
            }}
            className="mt-3 rounded-md text-sm font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Try again
          </button>
        </div>
      ) : projects.length === 0 ? (
        <p className="mt-10 text-neutral-400">No projects are available yet.</p>
      ) : (
        <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="sticky"
              style={{
                top: `calc(4.5rem + ${index * 0.75}rem)`,
                zIndex: index + 1,
              }}
            >
              <ProjectCard
                project={project}
                onImageClick={setSelectedProject}
              />
            </div>
          ))}
        </div>
      )}
      <dialog
        ref={imageDialogRef}
        aria-labelledby="project-image-dialog-title"
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            imageDialogRef.current?.close();
          }
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-transparent p-4 text-foreground backdrop:bg-black/80 sm:p-8"
      >
        {selectedProject && (
          <div
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                imageDialogRef.current?.close();
              }
            }}
            className="mx-auto flex min-h-full max-w-6xl items-center justify-center"
          >
            <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-background shadow-2xl">
              <header className="flex items-start justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    {selectedProject.industry}
                  </p>
                  <h2
                    id="project-image-dialog-title"
                    className="mt-1 font-heading text-lg font-bold text-foreground sm:text-xl"
                  >
                    {selectedProject.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => imageDialogRef.current?.close()}
                  aria-label="Close project image"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </header>
              {selectedProject.image && (
                <img
                  src={cloudinaryUrl(selectedProject.image, 1600) ?? selectedProject.image}
                  alt={`${selectedProject.title} full-size project screenshot`}
                  decoding="async"
                  className="max-h-[78svh] w-full bg-background object-contain"
                />
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
