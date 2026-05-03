import Script from "next/script";

const domTranslationGuardConfig = `window.__externalTranslatorDomGuard = Object.assign(window.__externalTranslatorDomGuard || {}, {
  policy: "balanced",
  sampleRate: 0.01,
  maxWarn: 3,
});`;

const DomTranslationGuard = () => {

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document */}
      <Script
        id="external-translator-dom-guard-config"
        strategy="beforeInteractive"
      >
        {domTranslationGuardConfig}
      </Script>
      {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document */}
      <Script
        id="external-translator-dom-guard"
        src="/external-translator-dom-guard.js"
        strategy="beforeInteractive"
      />
    </>
  );
};

export { DomTranslationGuard };
