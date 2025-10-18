import { Twitter, Mail } from "lucide-react";
import {
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiTypescript,
  SiJavascript,
  SiGo,
  SiDeno,
  SiDocker,
  SiKubernetes,
  SiNginx,
  SiRedis,
  SiMongodb,
} from "react-icons/si";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const AboutPage = () => {
  return (
    <main>
      <section className="max-w-4xl mx-auto p-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold tracking-tight">
            I'm devsnb. A Digital Craftsman, apparently.
          </h1>
          <p className="text-xl text-muted-foreground">
            Full-Stack Developer who gives a damn about clean code.
          </p>
        </div>

        <div className="mt-16 space-y-12">
          <div>
            <h2 className="text-3xl font-semibold text-primary mb-4">
              My Philosophy
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I build shit for the web. My passion is creating elegant,
              efficient, and scalable solutions. I live by the "you ain't gonna
              need it" principle, because over-engineering is a fucking disease.
              Clean code is my religion, but I'm not afraid to get my hands
              dirty and break some rules to get things shipped. I have a
              love-hate relationship with JavaScript; it pays the bills, but
              it's also the reason I drink.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-semibold text-primary mb-6">
              The Toolkit
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-muted-foreground">
              <div className="flex items-center space-x-3">
                <SiNextdotjs size={32} className="text-primary" />
                <span>Next.js</span>
              </div>
              <div className="flex items-center space-x-3">
                <SiReact size={32} className="text-primary" />
                <span>React</span>
              </div>
              <div className="flex items-center space-x-3">
                <SiNodedotjs size={32} className="text-primary" />
                <span>Node.js</span>
              </div>
              <div className="flex items-center space-x-3">
                <SiTypescript size={32} className="text-primary" />
                <span>TypeScript</span>
              </div>
              <div className="flex items-center space-x-3">
                <SiJavascript size={32} className="text-primary" />
                <span>JavaScript</span>
              </div>
              <div className="flex items-center space-x-3">
                <SiGo size={32} className="text-primary" />
                <span>Go</span>
              </div>
              <div className="flex items-center space-x-3">
                <SiDeno size={32} className="text-primary" />
                <span>Deno</span>
              </div>
              <div className="flex items-center space-x-3">
                <SiDocker size={32} className="text-primary" />
                <span>Docker</span>
              </div>
              <div className="flex items-center space-x-3">
                <SiKubernetes size={32} className="text-primary" />
                <span>Kubernetes</span>
              </div>
              <div className="flex items-center space-x-3">
                <SiNginx size={32} className="text-primary" />
                <span>Nginx</span>
              </div>
              <div className="flex items-center space-x-3">
                <SiRedis size={32} className="text-primary" />
                <span>Redis</span>
              </div>
              <div className="flex items-center space-x-3">
                <SiMongodb size={32} className="text-primary" />
                <span>MongoDB</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-semibold text-primary mb-4">
              Pet Peeves
            </h2>
            <ul className="list-disc list-inside text-lg text-muted-foreground leading-relaxed space-y-2">
              <li>Endless meetings that could have been an email.</li>
              <li>
                "Agile" methodologies that are just waterfall in disguise.
              </li>
              <li>
                When the designer's mockup is a pixel-perfect PNG of a unicorn.
              </li>
              <li>`node_modules` being heavier than a neutron star.</li>
              <li>Light mode. Seriously, what's wrong with you?</li>
            </ul>
          </div>

          <div>
            <h2 className="text-3xl font-semibold text-primary mb-4">
              Beyond the Code
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When I'm not coding, I'm probably doomscrolling on Twitter,
              pretending to be a VC, or wondering if I should have just been a
              farmer. The AI explosion is both terrifying and fascinating, and
              I'm trying to figure out how to leverage it before it makes me
              obsolete.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-semibold text-primary mb-4">
              Let's Connect
            </h2>
            <p className="text-lg text-muted-foreground">
              I speak Bengali, Hindi, and English. Feel free to reach out, but
              please don't ask me to fix your printer. Unless you're paying in
              pizza.
            </p>
            <div className="flex gap-4 mt-4">
              <Button asChild>
                <Link href="https://x.com/devsnb" target="_blank">
                  <Twitter className="mr-2 h-4 w-4" />
                  <span>X (Twitter)</span>
                </Link>
              </Button>
              <Button asChild>
                <Link href="mailto:dev.snehangshu@gmail.com">
                  <Mail className="mr-2 h-4 w-4" />
                  <span>Email</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
