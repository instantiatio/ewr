# Engineering Work Runtime

**Engineering Work Runtime (EWR) is a class of engineering environments in which people and AI organize, carry out, check and resume work on a system.** Products with different architectures serve this function by connecting intent, professional methods and actions to checks on the actual outcome.

[Read the full text](https://github.com/instantiatio/ewr/blob/main/foundations/eng/engineering-work-runtime.md)

Imagine launching a bilingual publication. You know your readers, understand which articles they need and can judge the quality of an issue. You also need to design the navigation, prepare translations, build a website and work out how to publish updates.

You can explore some decisions with AI and delegate other work in full. Suppose you want to decide how to organize the publication yourself and let an agent build and test the site. How do you arrange for someone else to publish the next article a month later and still honor your decisions?

## From AI agent to engineering environment {#what-the-environment-contributes}

An agent can write code, edit an article and run tests. That may be enough for a small, independent task. In publishing, one decision shapes many subsequent actions.

You decide that readers who switch languages should stay on the same article. The agent adds the links and the automated checks pass. You open an English article, select Russian and land on the home page. The link works. You have to find the article again.

It turns out the check only established that the server responded. Now the agent needs to trace how the site constructs the translation link, fix it and check **which article the reader actually sees**. The requirement still applies when the next issue comes out.

EWR helps keep the reader’s need, the editorial decision, the implementation, the test and the observed result connected. Whoever takes over can see why the check exists and when to change it.

## How the environment works {#four-connected-contributions}

| Component | Role |
|---|---|
| AI agent | Investigates the problem, selects methods and carries out the assignment |
| Professional methods | Describe how to solve a problem, when the approach applies and how to check the outcome |
| Agent execution environment (ADE) | Provides access to files, programs, computing resources and external services |
| Project resources | Preserve source material, decisions, results and the information needed to continue |

An agent can organize much of this work itself. If it can access files, build the site and open pages in a browser, a suitable method and those tools may suffice to check the links. A dedicated software engine, a scheduler or separate specialist agents are worth adding when they meet a specific need.

**EWR S34** is one example of an EWR. It is an AGENTS.md-based agent-native application. In version 8.0.6, instructions connect the agent’s work to the general principles in FPF and the applied methods in MethodPack. [Dynamic Method Generation](/ewr/eng/foundations/methods/) helps the agent find, adapt or develop a method.

## Why “Runtime”? {#work-takes-shape-during-execution}

Some of the work only becomes apparent during execution. If one article has a bad link, correcting the address and checking both directions may suffice. If a shared template generates the faulty links, the agent needs to fix the template and check every pair of pages.

Suppose an article has no translation yet. Should the site hide the language switch, offer the original or delay publication? That depends on editorial policy. A task that began with a link check now requires an editorial decision.

This is [System Formation](/ewr/eng/foundations/system-formation/) in practice. The system’s purpose and current state guide the choice of work. EWR provides the means to revise the plan and act on it.

## Independent work within an assignment

Suppose you authorize the agent to change and test the site locally and reserve the publication decision for yourself. The task, permitted actions, constraints and authority together define the agent’s **mandate**.

While you consider the options for untranslated articles, the agent can check existing pairs. It can help you choose by showing what readers would see in each case.

Can the agent publish the site? May it do so? Is the site ready? Each question calls for a separate answer. If approval is essential, the publishing system itself should enforce that requirement.

## Continuing beyond one session {#continue-beyond-one-session}

A month later, someone else opens the project. They need the current assignment, the translation policy and its rationale, up-to-date sources, test results and outstanding questions. These materials show what has been done and where to resume.

What if the previous session ended just after the agent requested publication? A missing reply leaves the outcome open. Before trying again, check which version readers can see and what happened to the previous run.

**The continuity of engineering work matters more than the continuity of any single AI session.**

## Place in the programme

[Instantiatio](/ewr/eng/foundations/instantiatio/) studies how an idea becomes a working system. [AI-native-first](/ewr/eng/foundations/ai-native-first/) helps decide what to delegate. [DEC](/ewr/eng/foundations/dec/) explores how an agent might recall a lesson from an earlier issue just when it matters. [IWE](/ewr/eng/foundations/iwe/) asks how the organization of work affects quality and total cost.

The value of autonomy lies in what it puts within reach. **Which projects can one person or a small team now undertake, and what would it cost to bring them to life?**

[How we built this site](/ewr/eng/cases/instantiatio-website/) · [Try EWR S34](/ewr/eng/try/) · [How EWR S34 works](/ewr/eng/how-iewr-works/) · [Русский](/ewr/ru/foundations/ewr/)
