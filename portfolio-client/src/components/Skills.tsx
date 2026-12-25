import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { skillCategories } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skil`ls" className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-center bg-[#F6F5F1]/40 px-5 py-16 text-[#18252D] sm:px-[clamp(1rem,11.46vw,200px)] sm:py-20">
      <p className="mb-5 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary/20">
        <span aria-hidden="true" className="size-2 rounded-full bg-primary/20" />
        Tech
      </p>
      <h2 className="font-sans text-[clamp(2.35rem,6.5vw,3.5rem)] text-pretty text-3xl font-black tracking-tighter text-foreground lg:text-center lg:text-5xl xl:text-6xl">
        Skills
      </h2>
      <p className="mt-2 text-muted-foreground">
        The tools I use to design, build and ship web apps.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map(({ title, description, icon: Icon, skills }) => (
          <Card key={title}>
            <CardHeader className="flex flex-col items-center ">
              <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-7" aria-hidden="true" />
              </div>
              <CardTitle className="font-heading text-xl">{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-wrap items-center justify-center gap-2">
                {skills.map((skill) => (
                  <li key={skill}>
                    <Badge variant="secondary" className="px-3 py-1 text-sm">
                      {skill}
                    </Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
