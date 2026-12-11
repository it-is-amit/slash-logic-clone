/**
 * Site settings.
 *
 * Contact details are hardcoded here on purpose: they are real business
 * details that have to stay identical across every page, so they live in
 * this one file instead of environment variables.
 */
export const contactDetails = {
  whatsappNumber: "919602010307",
  whatsappDisplayNumber: "+91 96020 10307",
  phoneHref: "tel:+919602010307",
  emails: [
    { label: "Projects", address: "slashlogickota@gmail.com" },
    { label: "General", address: "Info@slaslashlogi.in" },
  ],
} as const;

export const whatsappNumber = contactDetails.whatsappNumber;

export const whatsappDisplayNumber = contactDetails.whatsappDisplayNumber;

export const emails = contactDetails.emails;

export const primaryEmail = contactDetails.emails[0].address;

export const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hi Slash Logic, I would like to know more about your services.",
)}`;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || undefined;
