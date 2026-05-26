import { Job } from "@/types/job";

const CATEGORY_MAP: Record<string, string> = {
  ssc: "Government Service",
  banking: "Financial Services",
  railway: "Transportation",
  police: "Public Safety",
  teaching: "Education",
  state: "Government Service",
  central: "Government Service",
  psu: "Energy",
  other: "Government Service",
};

const EDUCATION_MAP: Record<string, string> = {
  "10th": "High School Diploma",
  "12th": "High School Diploma",
  graduate: "Bachelor's Degree",
  postgraduate: "Master's Degree",
  any: "High School Diploma",
};

export function JobSchemaMarkup({ job }: { job: Job }) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.notification_date,
    validThrough: job.apply_end_date,
    hiringOrganization: {
      "@type": "Organization",
      name: job.department,
      url: job.official_website,
    },
    employmentType: "FULL_TIME",
    industry: CATEGORY_MAP[job.category] || "Government Service",
    occupationalCategory: job.category.toUpperCase(),
    jobLocation: job.state
      ? {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressRegion: job.state,
            addressCountry: "IN",
          },
        }
      : {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressCountry: "IN",
          },
        },
    qualifications: job.eligibility_details,
    educationRequirements: EDUCATION_MAP[job.qualification] || job.qualification,
    experienceRequirements: job.eligibility_details,
    totalVacancies: job.total_vacancies,
    applicantLocationRequirements: {
      "@type": "Country",
      name: "IN",
    },
    jobBenefits: "As per government rules — salary, pension, medical, housing",
    ...(job.pay_scale && {
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "INR",
        value: {
          "@type": "QuantitativeValue",
          description: job.pay_scale,
        },
      },
    }),
    ...(job.apply_link && {
      url: job.apply_link,
    }),
    ...(job.notification_pdf && {
      relevantOccupation: {
        "@type": "Occupation",
        name: job.title,
        occupationCategory: job.category.toUpperCase(),
      },
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
