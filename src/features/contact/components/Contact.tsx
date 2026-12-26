import { contactLabelTagsSmall, emailTagsSmall } from "@/content/floatingTags";
import { site } from "@/content/site";
import Button from "@/ui/Button";
import FloatingTags from "@/ui/FloatingTags";
import Reveal from "@/ui/Reveal";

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
        <Reveal className="relative isolate">
          {/* Smaller screens: in the empty row beside the label. */}
          <FloatingTags tags={contactLabelTagsSmall} className="lg:hidden" />
          <p className="text-footer text-accent font-mono">{contact.label}</p>
        </Reveal>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <Reveal step={1} className="flex flex-col gap-2.5">
            <h2 id="contact-heading" className="text-contact text-text">
              {contact.heading}
            </h2>
            <p className="text-contact-lead text-muted">{contact.lead}</p>
          </Reveal>
          <Reveal step={2} className="relative isolate self-start lg:self-auto">
            {/* Smaller screens: in the empty space right of the button. */}
            <FloatingTags tags={emailTagsSmall} className="lg:hidden" />
            <Button href={`mailto:${contact.email}`} arrow="up-right">
              {contact.emailLabel}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
