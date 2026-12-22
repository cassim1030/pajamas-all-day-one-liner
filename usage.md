# Usage — pajamas all day

Run: `MAKEFUN_OUTPUT_DIR=/output node main.ts`

main.ts stores the selected 135-character sentence as a constant, creates the output directory ($MAKEFUN_OUTPUT_DIR, default /output), and writes entry.txt with a trailing newline. No dependencies, no file reading, no network.

Entry: The delivery driver saw my pajamas at 4 p.m., nodded like a colleague, and now changing feels like quitting a job I am finally good at.
Validation: run twice with MAKEFUN_OUTPUT_DIR set; entry.txt byte-identical both runs. SHA-256: a6f38210906f76ee200038618e72cc7d88502a3da61b76521e557a829c0ea99f
