// Runs before the page is painted, and marks it if this visitor's plan differs
// from the one in the HTML: they've saved progress, or the URL has settings.
export default function SavedPlanScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `try {
  document.documentElement.toggleAttribute(
    'data-saved-plan',
    /[?&](mode|order|grouping|topics|difficulty|weeks|hours)=/.test(location.search) ||
      ['1:completedQuestions', '1:showTopics'].some((key) => localStorage.getItem(key)),
  );
} catch {}`,
      }}
    />
  );
}
