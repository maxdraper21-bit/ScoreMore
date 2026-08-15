// Shared branding logic for pages that serve MULTIPLE teams (join, sign in,
// sign up, the onboarding chain, checkout, thank-you). These pages should
// never default to one specific team's colors or logo — that would be wrong
// for every other team using the same page.
//
// Known teams get their real school colors/logo below. Anything not listed
// (including teams added later via admin.html, before their colors sync
// from the Sheet) falls back to ScoreMore's own platform colors.

// Add real teams' colors/logos here once they're built, or rely entirely on
// the Google Sheet lookup below (recommended — set colors when adding a team
// via the "Add a New Team" panel on admin.html).
var SCOREMORE_TEAM_BRANDING = {};

// ScoreMore's own platform colors (matches styles.css --blue-darker / --crimson).
var SCOREMORE_DEFAULT_BRANDING = { primary: '#1E6B8F', secondary: '#E8734A', logo: null };

function scoremoreApplyBranding(branding) {
  document.body.style.setProperty('--team-primary', branding.primary);
  document.body.style.setProperty('--team-secondary', branding.secondary);
}

// teamKey: the ?team= value from the URL.
// sheetsUrl: your Google Sheets Web App URL, or '' to skip the live lookup.
// onReady(branding): called once with the branding actually applied — use
// this to show/hide a logo image, since logo isn't a CSS variable.
function scoremoreLoadBranding(teamKey, sheetsUrl, onReady) {
  var fallback = SCOREMORE_TEAM_BRANDING[teamKey] || SCOREMORE_DEFAULT_BRANDING;
  scoremoreApplyBranding(fallback);
  if (onReady) onReady(fallback);

  if (sheetsUrl) {
    fetch(sheetsUrl + '?type=teams')
      .then(function (res) { return res.json(); })
      .then(function (data) {
        var match = (data.teams || []).find(function (t) { return t.key === teamKey; });
        if (match && match.primary && match.secondary) {
          var branding = { primary: match.primary, secondary: match.secondary, logo: fallback.logo };
          scoremoreApplyBranding(branding);
          if (onReady) onReady(branding);
        }
      })
      .catch(function () { /* keep fallback */ });
  }
}
