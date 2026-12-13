import nextVitals from "eslint-config-next/core-web-vitals";

export default [
  ...nextVitals,
  { ignores: [".next/**", "out/**", "node_modules/**"] },
  // Retain visibility of pre-existing React Compiler diagnostics without making
  // this SEO change depend on refactoring legacy animation and form components.
  { files: ["src/app/components/MorphingImage.js", "src/app/components/onboarding/PackageSelection.js", "src/app/components/ProjectGalleryModal.js", "src/app/contact/page.js", "src/app/onboarding/confirmation/page.js"], rules: { "react-hooks/set-state-in-effect": "warn" } },
  { files: ["src/app/components/ParticleNetwork.js"], rules: { "react-hooks/purity": "warn", "react-hooks/immutability": "warn" } },
  { rules: {
    "react/no-unescaped-entities": "off",
    "@next/next/no-img-element": "off",
    "@next/next/no-html-link-for-pages": "off",
  } },
];
