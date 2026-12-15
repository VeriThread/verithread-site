// No analytics or external tracking in staging. Future outbound affiliate clicks:
// add data-affiliate="program" and rel="sponsored nofollow" only after Taylor approval.
document.querySelectorAll('a[data-affiliate]').forEach(a=>{a.rel='sponsored nofollow noopener';});
