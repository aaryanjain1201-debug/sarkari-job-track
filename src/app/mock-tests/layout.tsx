import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Mock Tests 2026 — SSC, UPSC, Railway, Banking Practice",
  description:
    "Free online mock tests for sarkari exam preparation 2026. SSC CGL, UPSC, Railway NTPC, Banking, Police — practice questions with explanations. Bilkul free!",
  keywords: [
    "free mock test 2026",
    "sarkari exam mock test",
    "SSC CGL mock test",
    "UPSC practice test",
    "Railway NTPC mock test",
    "banking mock test",
    "online practice test India",
    "sarkari naukri preparation",
    "govt exam practice",
  ],
  alternates: { canonical: "https://sarkarigovtjob.online/mock-tests" },
  openGraph: {
    title: "Free Mock Tests 2026 — Sarkari Exam Practice",
    description:
      "Practice for SSC, UPSC, Railway, Banking exams with free mock tests. Har question ka explanation bhi milega. Bilkul free!",
    url: "https://sarkarigovtjob.online/mock-tests",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Mock Tests 2026 — Sarkari Exam Practice",
    description: "Free online mock tests for SSC, UPSC, Railway, Banking exam preparation.",
  },
};

export default function MockTestsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
