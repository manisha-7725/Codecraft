# CodeCraft K–12 Next.js website

## Requirements
- Node.js 20.9 or later (LTS recommended)
- VS Code
- Internet connection for installing packages

## Run in VS Code
1. Extract this ZIP.
2. In VS Code choose File > Open Folder and open the `codecraft-nextjs` folder.
3. Open Terminal > New Terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open http://localhost:3000

## Important edits before publishing
- In `src/app/page.tsx`, replace `hello@codecraft.example` with the real company email.
- Replace the placeholder company details and proposed program descriptions with confirmed CodeCraft information.
- The enquiry form currently opens the visitor's email app using `mailto:`. It does not save enquiries to a database.
- No real testimonials, student counts, teacher credentials, prices or outcome statistics have been invented.
- The program tracks and sample projects are proposed website content and should be reviewed by CodeCraft before publishing.

## Brand colours
These colours are sampled from the supplied CodeCraft logo:
- Purple: #3730A2
- Orange: #F39E0B
- Navy: #0F172B
- White: #FFFFFF

## Main files
- `src/app/page.tsx`: homepage sections, program cards, grade filter, FAQ and enquiry form
- `src/app/globals.css`: responsive styling
- `src/app/layout.tsx`: page metadata and global CSS import
- `public/logo-header.webp`: horizontal header logo created from the supplied logo
- `public/logo-full.webp`: original supplied logo
