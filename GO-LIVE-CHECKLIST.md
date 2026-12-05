# Go live checklist: Procreate Tips

Production branch: `main`
Firebase project: `procreate-tips-website`
Hosting config: `firebase.json`, output directory `dist`

## Steps

1. Merge the approved build to `main`.
2. Run `npm install` and `npm run build`. Confirm the build passes with no errors.
3. Review screenshots one last time: home desktop, home mobile, one tip page.
4. Only after Jason says deploy, run from a machine signed in with `firebase login`:

   ```bash
   firebase deploy --only hosting --config firebase.json --project procreate-tips-website
   ```

5. Confirm the Firebase Hosting default URL loads the new site.
6. In Firebase Hosting, add custom domain `procreatetips.com`. Copy the exact A and AAAA records Firebase shows into Squarespace Domains DNS. Do not guess values.
7. Add `www.procreatetips.com` in Firebase Hosting and enter the exact CNAME record Firebase shows in Squarespace. Set `www` to redirect to the apex domain.
8. Wait for DNS to verify and for Firebase to provision SSL. Allow a few hours, up to 24 hours.
9. Verify `https://procreatetips.com` and `https://www.procreatetips.com` both load over HTTPS and land on the same site.
10. Check `/`, `/tips`, one tip page, `/about`, `/contact`, and `/privacy` on a phone and a desktop browser.

## Notes

- No secrets in the repo. Firebase access stays in local login or Cloud Agent secrets.
- No newsletter form in v1. Email capture is planned for v1.1 on Kit.
