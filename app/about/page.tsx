import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About the Jetson Developer Hub by Collabnix",
  description: "Who builds the Jetson Developer Hub, how content is produced and reviewed, our independence from NVIDIA, and how to contribute corrections, tutorials and results.",
  path: "/about/",
});

export default function About() {
  return (
    <>
      <PageHeader title="About" description="An independent, community-run developer hub for NVIDIA Jetson, built by Collabnix." crumbs={[{ label: "About", href: "/about/" }]} />
      <div className="prose-hub mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <h2 id="who">Who we are</h2>
        <p><a href={site.collabnix}>Collabnix</a> is a developer community focused on Docker, Kubernetes, AI and Edge AI. This hub is maintained in the open on <a href={site.github}>GitHub</a>. Every page has a "View source" link, and corrections arrive as pull requests.</p>
        <h2 id="author">Author profile: Collabnix</h2>
        <p>Articles are published under the Collabnix organisation and reviewed by a maintainer before merge. Each page shows publication and modification dates, and hardware-verified pages also record the device, software versions and test date.</p>
        <h2 id="independence">Independence</h2>
        <p>{site.disclaimer} We don't use NVIDIA logos, and device illustrations on this site are original schematics.</p>
        <h2 id="process">How content is made</h2>
        <ol>
          <li>Pick a real developer question (from forums, GitHub issues and search demand).</li>
          <li>Check official documentation.</li>
          <li>Design a safe experiment; anything non-read-only needs maintainer approval.</li>
          <li>Run it on our Jetson AGX Thor with the experiment runner, which captures and sanitizes evidence.</li>
          <li>Write original content around the evidence, then validate links and references in CI.</li>
          <li>Open a pull request; a human reviews it before anything is published.</li>
        </ol>
        <p>Read <Link href="/about/verification/">How we verify</Link> for the details.</p>
      </div>
    </>
  );
}
