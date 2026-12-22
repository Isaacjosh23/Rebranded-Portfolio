import { site } from "@/content/site";
import Button from "@/ui/Button";

// The tinted band's invitation: label, heading and line on the left, the
// Email button on the right (below the copy on mobile).
function Contact() {
  const { contact } = site;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-band px-gutter lg:px-gutter-lg pt-6 pb-4 md:px-10 lg:pt-11.25 lg:pb-6.25"
    >
      <div className="max-w-content mx-auto flex flex-col gap-4 lg:gap-6.25">
        <p className="text-footer text-accent font-mono">{contact.label}</p>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="flex flex-col gap-2.5">
            <h2 id="contact-heading" className="text-contact text-text">
              {contact.heading}
            </h2>
            <p className="text-contact-lead text-muted">{contact.lead}</p>
          </div>
          <Button
            href={`mailto:${contact.email}`}
            className="self-start lg:self-auto"
          >
            {contact.emailLabel} <span aria-hidden="true">↗</span>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Contact;
