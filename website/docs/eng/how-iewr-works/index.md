# How EWR S3S4 works {#how-iewr-works}

**EWR S3S4 — an AGENTS.md-based agent-native application.** It is not a separate AI model or an agent platform. It runs using the capabilities of Codex or another compatible agent environment.

## System Formation — solving the problem as a whole {#system-formation}

[More about System Formation →](/ewr/eng/foundations/system-formation/){ .section-action }

The work is organized around **System Formation**: the goal, intended use, and current state of the system being built determine the work needed. A predefined process does not replace that judgment. The agent recovers the engineering context — current requirements, decisions, dependencies between parts of the system, and material unknowns — and uses professional methods and check results to determine the next contribution. New findings may call for a different method, a revised plan, or dropping a task that is no longer needed.

## What EWR S3S4 contributes to Codex’s work {#why-codex-needs-iewr}

[Read “Why Codex needs EWR” →](/ewr/eng/foundations/why-codex-needs-iewr/){ .section-action }

Codex can plan, select methods, and check results without EWR S3S4. EWR S3S4 does not add intelligence to it: it establishes a systematic way to organize engineering activity through instructions, methods, and project context. The agent’s existing capabilities serve both to carry out the work and to determine and reconsider what work is needed.

You specify the result, its purpose, and the bounds of independent action. The agent carries out the work needed and checks the outcome.

It supports software development and change, engineering concepts and solutions, research, comparison of alternatives, and preparation of reasoned decisions. [Try EWR S3S4](/ewr/eng/try/) covers setup and getting started on your own task.

## You can begin with an unfinished idea

Describe the result you want, even approximately, or ask for help understanding the problem. EWR S3S4 can help clarify the result’s intended use and the conditions that matter for the work.

You can also ask it to explain its own capabilities, organization, or next steps. [Try EWR S3S4](/ewr/eng/try/) shows ordinary first messages and how to continue work; [Applications](/ewr/eng/applications/) describes the wider range of work.

## Your contribution and the agent's work

You define intent, value, important constraints, and the decisions you retain. You assess the result and decide whether to accept it. You can think through a question together with AI or delegate a result within agreed bounds.

The agent investigates the current situation, proposes or chooses methods, prepares and performs the work, checks actual results, and preserves decisions and evidence for continuation. It returns questions that need your knowledge or an undelegated decision while continuing independent authorized work.

EWR S3S4 calls joint thinking **S3** and delegated work **S4**. These describe participation, not a required sequence of stages.

[Skills for Engineers and Team Leads →](/ewr/eng/try/advanced/){ .section-action }

## Environment components {#what-you-open}

AGENTS.md is the entry point. The 8.0.5 application includes instructions, FPF, MethodPack, and resources for organizing engineering work: navigation, project directories, checks, and continuation materials. Your agent environment supplies file access, commands, computation, and other available tools.

| Part | Role |
|---|---|
| AGENTS.md and connected instructions | Connect the application, current task, working rules, and sources |
| FPF | General concepts, principles, and methods |
| MethodPack | Applied methods and accumulated specialization |
| Agent environment (ADE) | Execution tools, access, and technical boundaries |
| Project files | Inputs, decisions, results, checks, and continuation materials |

## How the work is organized

The architecture names seven connected functions:

| Function | Contribution |
|---|---|
| Context Formation — CF | Recover the current task, system state, decisions, and significant unknowns |
| System Formation — SF | Determine the contribution the system needs and its result criteria |
| Dynamic Method Generation — DMG | Find, reuse, adapt, or construct a suitable way of working |
| Execution Governance — EG | Connect an action to the assignment, authority, and execution conditions |
| Work Execution & Continuation — WEC | Perform the work, establish effects, and preserve continuation |
| Result Assurance & Feedback — RAF | Check fitness for use and return defects for correction |
| Human Interaction — HI | Obtain human contributions and deliver understandable results |

These functions are used according to the task. They are not seven mandatory stages or seven agents. Existing adequate decisions, methods, and results are reused. New information can change the next action.

## Functional architecture diagram {#functional-architecture}

The A0 diagram from iEWR 7.0.8 shows how the seven functions connect an assignment to method selection, execution, and result checks.

[![A0. Connections between the seven iEWR functions](architecture/IEWR-7.0.8-METHOD-ARCHIMATE-A0-r5.svg){ width="480" } Explore the iEWR 7.0.8 architecture](architecture/index.md)

## Methods for the task

For a new method choice, the agent checks for a sufficient FPF contribution, then the applied detail needed from MethodPack. DMG supplies what remains missing through adaptation or construction. Already established sufficient grounds are reused.

The agent looks up methods in the supplied FPF and the active MethodPack. Within the assignment, it can adapt a suitable method or develop and check one as needed. The agent searches online for methods when you explicitly ask it to. You do not need to commission each method separately. Useful contributions are retained in MethodPack for later tasks with their conditions and checking grounds.

The supplied MethodPack contains 37 candidate descriptions. Their purpose, conditions, and checking grounds determine their use. See the [method catalog](https://github.com/instantiatio/ewr-s3s4/blob/8.0.5/docs/METHOD_CATALOG.md) and [FPF, DMG, and MethodPack](/ewr/eng/foundations/methods/).

The agent keeps a [method-use log](https://github.com/instantiatio/ewr-s3s4/blob/8.0.5/docs/METHOD_USE_LOG.md) in `project/artifacts/method-use-log.md`. The default is one line per distinct application of an FPF or MethodPack method. You can ask the agent for a more detailed entry.

## Context that continues with the project

The agent organizes working materials and maintains the basis for continuation as the project changes. You do not need to design a separate context-storage system. Inputs belong in `project/source/`, results and checking materials in `project/artifacts/`, and continuation materials in `project/handoff/`.

Useful records connect the current assignment, decisions, source editions, obtained results, checks, unfinished work, and next questions. In a new session, the agent uses `project/handoff/CURRENT.json`, when present, to recover the current state and decisions. The method-use log helps identify the methods applied and their results. Ask “How can we continue this project?” and then discuss or assign the next contribution.

The project folder carries this basis between sessions. In the [GEO CRM case](/ewr/eng/cases/geo-crm/), preserved context supported the observed Codex → DeepSeek Harness → Codex continuation and subsequent finance guides. The current instruction determines what to do next; a saved proposal does not become a new assignment on its own.

With a Memebase connected, the agent can also draw on selected experience from other projects. [How DEC uses external memory](/ewr/eng/foundations/dec/).

## Check and continue

The agent compares the actual result with the assigned use and criteria. A discovered problem can return the work to a requirement, assumption, method, implementation, or check. Passing tests is evidence about the properties those tests observe.

The actual configuration determines available tools and access. Instructions guide the agent; technical protection is supplied by the ADE and connected systems where needed. [STATUS 8.0.5](https://github.com/instantiatio/ewr-s3s4/blob/8.0.5/STATUS.md) records release verification, and [Cases & Experiments](/ewr/eng/cases/) provides a checked application.

[Try EWR S3S4](/ewr/eng/try/) · [Architecture](https://github.com/instantiatio/ewr-s3s4/blob/8.0.5/ARCHITECTURE.json) · [Full ConOps](https://github.com/instantiatio/ewr-s3s4/blob/8.0.5/docs/EWR_CONOPS.md) · [Русский](/ewr/ru/how-iewr-works/)
