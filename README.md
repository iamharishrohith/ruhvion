# Ruhvion website (Next.js, 3D building)

- Uses the packages installed in `D:\Ruhvion\node_modules`; nothing to install here.
- `npm run build`, then `npx next start -p 4350 -H 127.0.0.1` and open http://localhost:4350
- `src/lib/places.ts`: every place and its address. `src/world/`: the 3D view (`engine.js`), the page texts (`pages.js`), the places and scroll order (`data.js`).
- `src/lib/ruhvion-data.ts`: company texts. `public/world/`: films and all-around pictures.
- The enquiry sends nothing until `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL` and `ENQUIRY_TO_EMAIL` are set; until then visitors are told so.
- Checks with the site running: `python tests/pages.py`, `tests/view.py pc|ph`, `tests/doors.py pc|ph`, `tests/nojs.py`
- The welcome page outside: `src/world/arrival.js` (sky, birds, nanotech opening, walk in), `src/world/garden-sound.js` (sounds, off until turned on). The sky follows the visitor's time; `/?sky=morning|day|evening|night` shows one on purpose. Check: `python tests/arrive.py pc|ph day [address] [first]`
- Its pictures and films come from `../living-stroke/entry`: `run.sh` renders, `skin.py` makes the nanotech surface, `python make.py day lines walk-day` (same for each light) puts them in `public/world`.
