import { PageHeader } from "@/components/page-header";
import { ValidationBadge, statusHint } from "@/components/validation-badge";
import { validationStatuses } from "@/lib/schemas";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How we verify Jetson content on real hardware",
  description: "Our hardware verification system: the experiment runner, evidence records, sanitization, validation statuses and what a Hardware Verified badge guarantees on this site.",
  path: "/about/verification/",
});

export default function Verification() {
  return (
    <>
      <PageHeader title="How we verify" description="A Hardware Verified badge is a claim backed by a file you can inspect. Here's exactly what it means." crumbs={[{ label: "About", href: "/about/" }, { label: "How we verify", href: "/about/verification/" }]} />
      <div className="prose-hub mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <h2 id="statuses">Validation statuses</h2>
        <table>
          <tbody>
            {validationStatuses.map((s) => (
              <tr key={s}><td className="w-56"><ValidationBadge status={s} size="md" /></td><td>{statusHint(s)}</td></tr>
            ))}
          </tbody>
        </table>
        <h2 id="runner">The experiment runner</h2>
        <p>Experiments are defined in <code>experiments/*.json</code> and run by <code>scripts/thor/run.mjs</code> from a trusted workstation over SSH. For each experiment it records the exact command, sanitized stdout and stderr, exit code, the expected exit code, duration, test time and device context (model, Jetson Linux, JetPack, kernel, GPU driver, CUDA, Docker, toolkit, power mode). It enforces timeouts and refuses container experiments when disk space is low.</p>
        <p>The physical device is <strong>never</strong> reachable from CI or from pull requests. Public CI only validates content and evidence files already in the repository.</p>
        <h2 id="sanitization">Sanitization</h2>
        <p>Before evidence is written, the runner removes hostnames, usernames, IPv4 and IPv6 addresses, MAC addresses, GPU UUIDs, serial numbers and a configurable list of private names. CI then re-scans every evidence file and fails the build if anything sensitive slips through.</p>
        <h2 id="guarantees">What the badge guarantees</h2>
        <ul>
          <li>The command or code shown was executed on the named device with the stated software versions.</li>
          <li>The output shown is the captured output, rendered directly from the evidence file. It is never retyped.</li>
          <li>The result matched the expected outcome. Expected failures (for example, demonstrating an error) are labelled as such.</li>
        </ul>
        <p>It doesn't guarantee the same result on other devices or JetPack versions. Those are listed as documentation-only.</p>
        <p>Evidence lives in <a href={`${site.github}/tree/main/evidence`}>evidence/</a> on GitHub.</p>
      </div>
    </>
  );
}
