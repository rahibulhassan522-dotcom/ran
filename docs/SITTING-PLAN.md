# Video 2 sitting pose plan

Written 27 Dec 2026 from the approved script and the skill's rules. **Plan only:** the engine code is on her computer, so nothing here has been built or tested. Where I guess how the engine works, it is marked [guess].

## The problem
- Lessons (video 1, part 3): "Cast cannot sit: no floating on beds; stand them beside the furniture."
- Lessons (video 1, bus): the rule for a good sit is "bottom on the seat, knees forward, feet down". So the hero did sit on the bus in video 1 [guess: that bus pose exists in `moves.ts` or `bus.ts`; check first].
- Video 2 needs about 14 sitting moments, and two of them (the box scene and the warm scene) are on the bedroom floor with no furniture to hide the legs.

## Rule: hide what is hard (look-and-motion, trick 5)
"Sitting: table, bed or stairs hide the legs." So most sitting shots need **no legs at all**. Only 2 poses really need new drawing.

## The 4 poses to make
| Pose | What it is | Legs drawn? | Used for |
|---|---|---|---|
| **A. Behind something** | upper body only, hips at seat height, behind a table, desk, seat back or front row | no; the near object covers them (`stage.ts` occ) | most shots |
| **B. Chair, legs seen** | side or three-quarter: bottom on the seat, thighs forward, shins down, feet flat with shadows | yes | hero on the bus (reuse video 1); Mom on a kitchen stool |
| **C. Floor sit, cross-legged** | bottom on the floor, knees out, shins crossed in front | yes, but notes, the shoebox and the lamp in front cover most of them | Kip in the box scene; you and Kip in the warm scene |
| **D. Asleep on the floor** | Kip lying on his side under a blanket, head on a pillow, one hand out holding notes | no; the blanket covers the body | end of the warm scene |

For pose A, don't push the standing puppet down into the floor: from a side camera the legs would show through. Hide the legs or leave them out [guess: depends on how puppets are built in `moves.ts`].

## Every sitting moment in the script
| # | Script moment | Who | Pose | What hides the legs / how |
|---|---|---|---|---|
| 1 | Bus, front seat (parts 1, 3, 12) | old ladies | A | seat backs of the bus; they turn around (a head turn, 4-6 pictures) |
| 2 | Bus: "...and sit down" (driver's lunch) | you | B | reuse the video 1 bus sit; cut from standing to seated |
| 3 | Breakfast, test-score lie | you | A | kitchen table, shot chest up |
| 4 | Mom's soup, three nights | you | A | table and the big green pot |
| 5 | Classroom (broom joke, note, Benno) | you, Dani, kids | A | school desks; the far kids are small copies |
| 6 | "You stand up" (Benno) | you | A, rising | body rises behind the desk, about 10 pictures, soft start and stop |
| 7 | "He sits down next to you" (lunch) | Benno | A | lunch table; cut from standing to seated |
| 8 | Box scene: "Kip sits on the floor" | Kip | C | from the door: back of his head first (cheap), notes around him; to stand up, cut |
| 9 | Dinner: "his chair is empty" | (nobody), Mom | A | empty chair, no puppet; Mom stands |
| 10 | School hall, last row | Kip, Mom | A | backs of the chairs and heads in the row in front |
| 11 | "Kip slides down in his chair" | Kip | A, sliding | body moves down 15-20 cm behind the front row, about 8 pictures, eyes stay above the line |
| 12 | "Kip sits up" | Kip | A, rising | the same move in reverse, a little faster |
| 13 | Warm scene: "you sit on the floor together" | you, Kip | C | shoebox and the note piles near the camera; lamp light; mostly chest-up shots |
| 14 | "He falls asleep on your floor" | Kip | D | blanket; one wide shot from above, then a close-up of the hand with the notes |
| 15 | Mom "laughs until she has to sit down" | Mom | B or A | start of the bend, cut, Mom already on a stool behind the counter |
| 16 | "A line forms at your desk" | you | A | desk |
| 17 | Grandpa's birthday (flashback) | Grandpa, family | A | birthday table |

The hall parents and classroom kids are also pose A: near ones are proper puppets behind desks or chairs, far ones are small copies.

## Moves between standing and sitting
- **Sit down or get up in full view: don't animate it.** Cut from the start pose to the end pose (like falling, trick 9).
- **Rising behind a desk (6, 12) and sliding down (11):** fine to animate, because the desk or the front row hides the hips. Use arm-raise timing: about 8 to 10 pictures, quick for the first 5, then a soft stop.

## Check for every sitting shot (add to the video 2 CHECKLIST)
- [ ] Bottom ON the seat or floor: no gap, no sinking in
- [ ] Knees forward, feet flat on the floor with a foot shadow (poses B and C)
- [ ] Nothing floats; the hiding object really is in front (occlusion)
- [ ] From a side camera, no legs show through a chair, desk or floor
- [ ] Hands rest ON the table, knees or notes; arms never cross into an X
- [ ] Eyes stay above the front row or desk; heads aren't cut off
- [ ] Notes and the shoebox don't cover the faces or the hands doing the joke
- [ ] Look at the render at 1 picture a second for rises and slides (mid-shot faults)

## Order of work (on her computer)
1. Check how the video 1 bus sit was made (pose B for the hero). Reuse it.
2. **Build pose C first.** It's the hardest and carries the warm scene (the scene that must work with the sound off). Make one still in the real bedroom: you and Kip on the floor, the shoebox and notes in front, lamp light. Front, three-quarter and side views, hero beside Kip for size.
3. Then pose A (Kip in the hall last row) and pose D (Kip asleep).
4. Audit each picture large (w=900) and fix it at least 3 rounds before showing her.
5. Show her one sheet with poses A to D. Once she approves, add the poses to `MUST-HAVE-MOVEMENTS.md` and reuse them. Then make the full character sheets (approval 2).
