# AI chat 1: company search

Share link: https://claude.ai/share/fd0b0b7c-4446-494a-a3c4-0687957c18fb

Copied from the chat by hand. Speaker labels were added. Attached files and screenshots are not included.

---

## Me

[Pasted the FileSure "Send your work" page]

```text
[Skip to content](https://careers.filesure.in/project/send#main)
[Careers](https://careers.filesure.in/)
[About FileSure](https://www.filesure.in/about)[filesure.in](https://www.filesure.in/)
Take-home project
Company search
Send it byThursday, 31 December at 11:59 pm India time1 day left
What to send

[1Live pageStill needed](https://careers.filesure.in/project/send#live)
[2GitHub repositoryStill needed](https://careers.filesure.in/project/send#repo)
[3AI chatsStill needed](https://careers.filesure.in/project/send#chats)
[4VideoStill needed](https://careers.filesure.in/project/send#video)

Questions? Reply to the project email and our team will help.
[1The project](https://careers.filesure.in/project)[2Send your work](https://careers.filesure.in/project/send)
Send your work
We need all four, and every link must open for anyone without signing in. We test each link when you press Send and tell you which one to fix. You can send only once.
The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.
We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?

Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.
If you read from a script, we can’t take your project forward, because we can’t tell what you understand.
Live page
The working page, open to anyone. Not a file and not localhost
GitHub repository
It must be public. We read your code from here, so push all of it
Your AI chats
Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent
0 of 10 links
Video
YouTube (unlisted), Loom or Google Drive. About 5 minutes, 10 at most, with your screen, face and voice. Share it so anyone with the link can watch
Anything we should know? optional
0 of 600 characters
I have read how to make the video and I followed it: I explain my project in my own words, and I don’t read from a script
My video shows my screen, face and voice, and every link opens without signing in
Send my project[Back to the project](https://careers.filesure.in/project)
Instant access to business intelligence
Careers

[Open positions](https://careers.filesure.in/#jobs)
[Why FileSure](https://careers.filesure.in/#why)
[Write to us](mailto:careers@filesure.in)

FileSure

[filesure.in](https://www.filesure.in/)
[About](https://www.filesure.in/about)
[Meet our team](https://www.filesure.in/team)

Legal

[Hiring privacy](https://careers.filesure.in/privacy)
[Terms](https://www.filesure.in/terms-and-conditions)
```

## Claude

Due tomorrow (31 Dec), 11:59 pm, and you can only send once. All four still show "Still needed".

In this order:

Deploy the live page and test it in an incognito window.
Push all code to a public GitHub repo. Check that no API keys or .env files are in it.
Export your AI chats as .md into an ai-chats/ folder, and grab their Share links (max 10). If you use this chat for the project, include it too.
Record the video (about 5 min, max 10) with screen, face and voice. No script, just a few points: demo, one input-to-result trace, your decisions, how you steered the AI, one real AI mistake and how you fixed it.

Aim to finish by tomorrow evening, so a broken link or failed upload doesn't sink you.

Where are you at, is it built yet? If not, paste the [project page](https://careers.filesure.in/project) text and we'll scope the smallest version that works.

## Me

okay u got it? this is for my job interview project

## Claude

Got it: FileSure's take-home is your job interview project, due tomorrow night, and you send it once. I'll help you ship it.

One thing to keep in mind: they want to hear you explain it, so I won't write a video script. I can grill you with mock questions instead.

What's built so far?

## Me

[Attached: companies, 61.1 kB]

take this\

## Claude

Got it. 600 companies, 7 columns, no fully duplicate rows, and every company number is unique.

Things your search needs to handle:

Repeated names: only 424 unique names across 600 rows. Like two "Rahul Sharmas" in one class, so show the company number, state and status in results.
Old names: 90 companies have one. Searching an old name should probably find the company and say why it matched.
Suffix variations: I see both "Pvt Ltd" and "Private Limited". Treat them as the same.
Status: there are 4 values (Active, Amalgamated, Strike Off, Under Liquidation), which makes an easy filter.

These come from the data alone. I haven't seen what FileSure actually asks for, so paste the text from the project page before we build anything.

## Me

The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

Find companies by name, old name or company number, even with a spelling mistake
Show enough to tell two similar companies apart
Filter by state and status
Make it clear when nothing matches, and what to try next

[Download the company list (CSV)](https://careers.filesure.in/public/data/companies.csv)
Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

## Claude

I'll build it as a small static site you can put straight on GitHub Pages, with tests so you can show how you checked it.

company-search.zip has the finished search. The tests pass, but I haven't opened the page in a browser, so check that yourself.

Unzip, run python3 -m http.server in the folder, and open http://localhost:8000. Try typos, old names, filters and a nonsense word, on phone width too.
Push it to a public GitHub repo, then turn on Settings → Pages → deploy from main, root.
Add an ai-chats/ folder with this chat exported as .md, and copy its Share link. This chat also has your contact and memory-based context nowhere in the visible text as far as I can tell, but skim the export before pushing it to a public repo.

Before recording, understand these choices and change any you disagree with:

No backend: 600 rows is small enough to search in the browser.
"Pvt", "Ltd" etc. are ignored: almost every company has them.
Typo allowance depends on word length: none for 1–3 letters, one for 4–7, two for 8+.
Every typed word must match: fewer junk results, but one badly wrong word means no result.

For "what the AI got wrong", there's a real one here: my test expected "quillon agro" to return Quillon Agro India, but a plain "Quillon Agro Private Limited" also exists. The search was right and my test was wrong. Tell it as my mistake, and how running the test exposed it.

Want me to grill you with mock questions once it's live?

[Attached: Company search, ZIP]

## Me

listen lets not jump on coclusion tell me first how to unzip and in vs code or antigravity and i want to add small rag if poss

## Claude

Working out setup steps for Windows and Mac.

Unzip

Windows: right-click company-search.zip → Extract All.
Mac: double-click it.

Run it (VS Code or Antigravity, same steps)

File → Open Folder → pick the extracted folder (the one with index.html).
Terminal → New Terminal.
Type python -m http.server (on Mac, python3).
Open http://localhost:8000. Ctrl+C stops it.

Don't double-click index.html; the company list won't load that way.

RAG: possible, but I wouldn't

RAG is like an open-book exam: fetch the right pages, then let an AI write the answer from them. Your task is "find the right company", which is only the fetching part.

It would also need an AI model and usually a server to hide the API key (never put a key in a GitHub Pages site). That's more to break and explain, with a deadline tomorrow.

If you want a smart touch, let people type "active companies in Gujarat" and have the search set the filters itself. It's small, needs no key, and isn't RAG, so don't call it that.

Get the basic version live first. Then do you want that add-on, or still RAG?

## Me

looks good but need smart touch with good ui

## Claude

Adding smart search ("active companies in Gujarat") and cleaning up the look.

company-search-v2.zip has the smart search and a cleaner card layout. Tests pass, but I haven't seen the new look in a browser.

Extract it, open that folder in VS Code and run the server from there. Your screenshot's URL has /Downloads/ in it, so the server is currently sharing more than the project. Stop it with Ctrl+C, and afterwards use plain http://localhost:8000.

Try these:

active companies in Gujarat
struck off manthan in Delhi
sahyadri helthcare

It only understands full state names with correct spelling, plus status words. It's simple pattern matching, not AI, so call it that in the video. Asking for this after seeing the first version is also a good "how I steered the AI" example.

If it looks right, push it to GitHub next. Send me a screenshot if anything looks off.

[Attached: Company search v2, ZIP]

## Me

publish on git procedure manually

## Claude

1. Create the repo
On github.com → New → name it company-search → Public → don't tick README → Create.

2. Add your chat export
Put the .md file inside ai-chats/ (create the folder if it's missing; Git skips empty ones). Skim it for anything personal, since the repo is public.

3. Push
In the VS Code terminal, inside the project folder (stop the server with Ctrl+C first):

```
git init
git add .
git status
git commit -m "Company search"
git branch -M main
git remote add origin https://github.com/Ashwingudur/company-search.git
git push -u origin main
```

At git status, check that only project files are listed. If Git asks who you are, run these, then commit again:

```
git config --global user.name "Ashwin"
git config --global user.email "ashwingudur@gmail.com"
```

4. Turn on the live page
Repo → Settings → Pages → Source: Deploy from a branch → main, / (root) → Save.

After a minute or two it should be live at
https://ashwingudur.github.io/company-search/

Open it in an incognito window and run a few searches.

Later changes (like adding the final chat export):

```
git add .
git commit -m "Add AI chats"
git push
```

If any command errors, paste it here.

## Me

ah before that i need a live page, where to publish vercel or git pages

## Claude

GitHub Pages. You need the public repo anyway, so it's one account and one switch. Vercel is also fine, but its extras don't help a static page like this.

The one catch: Pages publishes from the repo, so push first (steps 1 and 3), then turn on Pages (step 4). The chat export can wait and be pushed later.

Your live link will be https://ashwingudur.github.io/company-search/

## Me

repo https://github.com/Ashwingudur/Company-Search.git verify

## Claude

Checking it now.

The repo exists and is public, but it's empty. Nothing has been pushed yet.

In the VS Code terminal, inside the folder with index.html (the v2 one):

```
git init
git add .
git commit -m "Company search"
git branch -M main
git remote add origin https://github.com/Ashwingudur/Company-Search.git
git push -u origin main
```

If it says remote origin already exists, run this, then push again:

```
git remote set-url origin https://github.com/Ashwingudur/Company-Search.git
```

After that, turn on Settings → Pages → main, / (root). Your live link will have capitals: https://ashwingudur.github.io/Company-Search/

Say "pushed" and I'll check again. If it fails, paste the terminal output.

## Me

next step publishing on site steps

## Claude

Checking the push first.

Your push worked: all the files are there and the tests pass.

Now turn on the live page:

Open https://github.com/Ashwingudur/Company-Search
Settings (top bar of the repo, not your account) → Pages (left menu)
Source: Deploy from a branch
Branch: main, folder: / (root) → Save
Wait 1–2 minutes, refresh, and click Visit site

Link: https://ashwingudur.github.io/Company-Search/

Test it in incognito and on your phone. A 404 in the first few minutes is normal.

Still missing from the repo: the ai-chats/ folder. They won't accept the project without it, so add it before you press Send.

## Me

link not working
i will add the chat md file at end of this

## Claude

Checking what GitHub says about the page.

I couldn't check the page status from here (GitHub rate-limited me), so check these:

Settings → Pages: it must say Branch main, / (root), and you must have clicked Save.
Actions tab: look for "pages build and deployment". Yellow means wait, green means it's live, red means open it and send me the error. If there's no run at all, Pages isn't switched on.
Exact link, capitals matter: https://ashwingudur.github.io/Company-Search/

If the run is green but you still see a 404, hard refresh with Ctrl+Shift+R or try incognito.

If it's still broken, send a screenshot of the Pages settings screen.
