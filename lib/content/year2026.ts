const year2026 = `## Self-studying 2026

*updated 31st Dec 2026*

## Monthly updates

### Review of initial goals

- become a Kubestronaut - ✅ - got it in March I believe. Quicker than expected. Glad I did it, it was on my unofficial todo list for years. Ultimately, I still believe anyone that does the course and puts the time to learn the expected material (on KodeKloud) can pass any of these exams and wouldn't classify them as hard
- obtain my Stanford AI Professional Certificate ❌ - ended up being a big financial investment that I didn't want to commit to (not sure what I was thinking 😄 but also the prices increased too much)
- make a cool project - ✅ - after getting a job as a Backend Eng mid-year I could say some cool stuff I did internally. One thing I developed externally and then started using internally (even though in a more advanced state) was an AWS AgentCore to ADK Event translator for short-term events. Here is an issue I opened on adk's github - https://github.com/google/adk-python/issues/6920 It was something new so AI couldn't really help so it was an exciting little project. In addition I also contributed (a tiny bit) to envoyproxy
    - ratelimit: add WEEK to envoy.type.v3.RateLimitUnit so dynamic weekly overrides can be applied https://github.com/envoyproxy/envoy/issues/49238
    - feat: make WEEK rate limit reset day configurable https://github.com/envoyproxy/ratelimit/pull/1263
    - also started joining envoy/agentrouter's weekly monday meetings and am getting involved in agentrouter's cost-tracking working group 

Check my 2027.md for next year updates and initial goals :)

### December

- got an annual subscription to TryHackMe and started to path for SOC Analyst 1
- also did TryHackMe's Advent of Cyber 2026 - it was nice. Though it was similar to last year and given I have done other THM courses, it was simple but it was nice to be part of the event
- read through the book Distributed Systems in Production: resilience, delivery, and observability. It's a 4 chapter book with each chapter coming from a book on distributed systems. I took note of some of the books to read in the new year.

### October & November

- I dedicated all my free time to preparing and teaching for Stanford's Probability for AI course - https://pai.stanford.edu/

It was my first time teaching probability, statistics, MLE (hill-climbing, scoring, updating params) to a bigger group. Each week around 10-11 students attended covering the previous topics but also deep learning and fairness. The latter topics I feel were rushed but it's fine for a 6 week course and it can be used as a guide on what is to study (what topics to search for). I am glad there were students participating and answering/asking questions. Even though more advanced topics were covered, I wanted to make sure their fundamentals are in tact and that a model "learning" is essentially feeding it data, initializing it with some random parameter values for each feature, making predictions, measuring how wrong those predictions are using a loss function, and iteratively adjusting its parameters to minimize that loss

As we went I also shared open and free resources for people that wanted to learn further and ultimately - CS109 which PAI is based on. 

I also got 2 recognitions from 2 students :)

- I wanted to say thank you for leading our section in Probability for AI. Your help made a real difference in how I'm learning.
- Huge thank you for all the extra time and effort you put into each weekly section, for patiently answering every single question I had (even the rhetorical ones!), and for sharing all the additional learning materials. What I appreciated most was how invested you were in helping us understand and learn more.
I only wish we could have you as a reference on our resumes! :) 
Thank you for everything!

I hope my live sessions, as an addition to Chris Piech's pre-recorded videos helped some students and understand what ChatGPT is under the hood and continue learning :)

In terms of feedback, I always paused for questions and encouraged students to explain their train of thought on how they got to an answer. Even if two students say the same thing, often they reach it using different paths, and I wanted people to speak out those paths ad those paths can show understing or lack of fundamentals. Because of this I aften didn't go through all the materials on the slides but I made a decision to make sure fundamentals are understood and students speak their minds.

I would do PAI in 2027 again :)

### September

- read through Berkley's Intro to Networking course [book](https://textbook.cs168.io/) - definitely helped me clarify on what each TCP/IP layer's role is when sending a packet. Also the sections on ARP, DNS and NAT - Definitely a resource I will refer to in the future
- read [Kubernetes and Networking](https://learning.oreilly.com/library/view/networking-and-kubernetes/9781492081647/) - learned why we moved on from iptables in k8s (i also watched [this video](https://www.youtube.com/watch?v=yOGHb2HjslY&t=1772s&pp=ygUMazhzIGlwdGFibGVz)) and chapter 2 talked through each word in the output of some of the popular linux networking commands (ping, traceroute, nmap, telnet, dig, netstat, netcat, curl)
- learned about [conntrack](https://www.markbetz.net/2023/12/12/exhausting-conntrack-table-space-crippled-our-k8s-cluster/?utm_campaign=conntrack-exhaustion-in-kubernetes-causes-and-fixes&utm_medium=referral&utm_source=newsletter.devopscube.com)
- started learning (reading the docs and playing with it in a kind cluster) about Envoy's [AgentRouter](https://theagentrouter.ai/) (previously Envoy AI Gateway)

### August

- tried to contribute a bit towards bring ADK and AgentCore memory together - [allowing an adk agent to store short-term memory in aws](https://github.com/google/adk-python/issues/6920)
- i went over the first third of the interpreter in go book but I keep re-reading the code as I believe I understand the ideas behind a lexer, parser - but if I try to implement it myself I go blank... and I want to be able to do it without AI support

### July

- finished TryHackMe's [DevSecOps](https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-NGEUYQDGZB.pdf) module
- finished TryHackMe's [AI Security](https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-7HBH15SEC3.pdf) module
- started again going over Writing an interpreter in Go (third time's the charm :D ; 1st time - I read it halfway, 2nd time - I followed along and rushed the end but understood only half, now... it's going better)
- followed along this nice guide on [How to Build Kubernetes Networking Without Kubernetes: Do What the CNI Does By Hand](https://www.freecodecamp.org/news/how-to-build-kubernetes-networking-without-kubernetes-do-what-the-cni-does-by-hand/)

### June

- read Building Generative AI Services with FastAPI
- started the Cyber Security 101 path on tryhackme

### April & May 

- Decided to learn a bit of Japanese as I found this amazing game - [Wagotabi](https://www.wagotabi.com/) - an adventure game going around actual JP prefectures, interacting with ingame characters and learning grammar/vocab (great gamified way to learn a language) + did daily Kanji studies with Tanaka san's [Kanji camps 1&2](https://japanese-tanaka-san.com/materials/kanjicamp). As Korean and Japanese are quite similar I played the game with Korean as a base language as making grammar comparisons was so much easier + there were plenty of vocab similarities which also helped me keep my Korean going as I don't speak much these days

### March

- Got my [Kubestronaut](https://www.credly.com/badges/974ab126-8d0e-4d2a-a5d2-cbc65776c5ec/linked_in_profile) title :party: (after passing KCSA and KCNA)
- started preparing for Certified Backstage Associate but doubt will take it soon - think I need a break from KodeKloud style learning
- started following [Build Your Own Kubernetes Operators with Go and Kubebuilder](https://youtu.be/odP153inZUo)
- read [Generative AI on Kubernetes](https://www.redhat.com/rhdc/managed-files/cl-oreilly-generative-ai-kubernetes-analyst-material-3188555kr-202603-en_0.pdf) - an amazing book
- vibed this new cool terminal-like personal website to use going forward - https://divakaivan.github.io/ (repo: https://github.com/divakaivan/divakaivan.github.io)

### February

- passed Certified Kubernetes Administrator exam [link](https://www.credly.com/badges/97374246-8630-463b-8991-1424b030d273)
- passed Certified Kubernetes Application Developer [link](https://www.credly.com/badges/91229755-ea37-4a9b-91eb-7c840a2fcb53)
- passed Certified Kubernetes Security Specialist [link](https://www.credly.com/badges/0c21225b-7dc7-4c4a-9525-789bb711f12f)
- almost felt like I'm over-studying after work but I'm glad I found my spots to actually rest :D
- passing CKS felt the most rewarding as it included not only K8s knowledge but general docker and linux knowledge
- next month I will do KCNA and KCSA - the last two 

### January

- signup to KodeKloud's annual sub and covered the CKA course + CKA exam series - killer.sh exam simulatios
- delayed taking a day off for the exam so will update if I passed CKA in Feb

### Initial goals:

- wrote this down at the start of Jan 2026
- become a Kubestronaut
- obtain my Stanford AI Professional Certificate
- make a cool project
`;

export default year2026;
