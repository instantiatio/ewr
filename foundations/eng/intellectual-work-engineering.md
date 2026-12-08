# Intellectual Work Engineering

*From engineering intelligence to engineering intellectual work*

[Русский](../ru/intellectual-work-engineering.md) · [Russian edition used for this translation](https://github.com/instantiatio/ewr/blob/28d9569d81e028f9f80468035d900688a867a7d7/foundations/ru/intellectual-work-engineering.md)

We follow advances in language models, compare benchmark scores and discuss architectures, parameter counts and reasoning ability. We pay much less attention to how we organize the work we do with the intelligence already available to us.

I see an imbalance here. Our understanding of how to organize intellectual work seems to lag behind what those doing the work can already achieve. **If we hold the model fixed, how do the ways we frame a task, build its context, choose methods and check the outcome affect the quality of the result and the total cost of obtaining it?**

## From intelligence to intellectual work

A processor’s computing power alone does not produce useful applications. Designing processors takes enormous intellectual and financial resources. Yet individuals or small teams created the first versions of many well-known programs and games, including Volkov Commander, Winamp, Minecraft and Doom.

The economics of creating computing power differ fundamentally from the economics of creating value with it.

The same applies to AI. The creators of OpenClaw and Hermes Agent draw on intelligence that is already available and offer new ways to organize work.

Four concepts matter here:

- **Intent** is a change we want to bring about in the world.
- **Intelligence** is the capacity to solve intellectual tasks.
- **Intellectual work** is the use of intelligence to realize an intent.
- **A result** is the change actually brought about.

A result’s intended use determines what counts as fit, and checking establishes whether it is fit. The capabilities of a particular LLM can stay the same while the complexity, quality and value of the results obtained with it vary considerably.

## The elementary act of intellectual work

An LLM operates by predicting the next token. A sequence of such operations can produce complex intellectual transformations.

An LLM with fixed weights does not accumulate experience in those weights between inferences. A past interaction is available to the model to the extent that the working context represents it.

We can describe an elementary act of LLM-based intellectual work as follows:

**Context Formation → LLM Inference → Inference Utilization**

- **Context Formation** means assembling the working context.
- **LLM Inference** is the intellectual transformation of that context.
- **Inference Utilization** means putting the result of inference to use.

Inference is generally stochastic. The same context can yield different results. Even with the model and generation parameters fixed, changing the working context can influence the distribution of possible outcomes. **Forming the context gives us a way to guide the intellectual work an LLM performs.**

We can use the output to form the next context (Next Context Formation), perform an action (Action Execution) or deliver a result (Result Delivery). An action may yield new information for the next intellectual act.

## From a single act to sustained work

Work links intellectual acts together, from intent to result. Each inference can draw on earlier results and on information gained through interaction with the world.

Continuing the work requires retaining the intent, the state of the task, decisions and the outcomes of actions, and bringing relevant information into the working context. If a check contradicts expectations, the work must change accordingly.

A single inference cannot provide this continuity. **Long-term memory, persistence in pursuing a goal, interaction with the outside world and the ability to resume after a break are properties of the way intellectual work is organized.** An LLM on its own does not provide them.

## When you are the harness

> A harness is the environment that organizes an LLM’s work. It forms the context, connects the model to tools and governs how the output of inference is used.

Each time you address an LLM, the chat environment builds a working context from your new message and the available conversation history. The reply becomes part of that history. This gives the conversation continuity.

Suppose you need a Python program. You describe the task in a chat, upload your source materials, receive the code, save it to a file and run it. If something goes wrong, you copy the error message into the chat and get revised code.

You connect inferences to actions, supply additional context and decide what to do next. You perform many of the functions of a harness yourself.

If the agent environment does not take on that work, you are the harness.

The idea behind an LLM agent is to automate this work using the model’s own intelligence. Its functional architecture can be expressed in a formula:

**Agent = LLM + Harness**

The LLM can play two roles. It can carry out the substantive task, and it can do the intellectual work of organizing it. The harness provides the means for both.

## Two ways of organizing work

The environment connects individual intellectual acts and supports interaction with people, memory, the objects being worked on and tools. The technical and intellectual aspects of organizing work address different questions.

| Technical organization | Intellectual organization |
|---|---|
| Provide access to tools | Determine which tool is needed |
| Provide a repertoire of methods | Choose and adapt a method |
| Retrieve information from memory | Decide which information matters |
| Run tests | Determine what needs to be tested |
| Save the result | Assess its fitness for use |

This is a distinction between functions. Their implementation may overlap within a software component. A harness can use an LLM to organize the intellectual side of the work as well.

One way to understand the development of agent environments is to look at the expanding range of functions people can delegate. AutoGPT and BabyAGI automated chains of intellectual acts. Claude Code and Codex CLI connected the agent to development tools. Cursor, Roo Code and Codex App are developing specialized work environments. OpenClaw and Hermes Agent support longer-running activities by retaining context between sessions, accumulating experience, responding to events and allowing the agent to take the initiative.

The elementary act stays the same. What changes is the organization of the work.

## From model weights to the organization of work

An April 2026 review, [Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering](https://arxiv.org/abs/2604.08224), describes a shift in engineering attention from model weights to context and then to the external environment:

**Weights → Context → Harness**

Externalization moves some functions into external structures that can be saved, checked, changed and reused. Memory supports continuity, skills enable the reuse of professional methods, and protocols define rules of interaction. The harness organizes their use together.

## What do AI agents still need?

With an agent doing development work, programmers no longer have to copy code from a chat into an editor and bring back the error messages. The agent can work with files, run the program and fix errors. It may still need guidance on how to investigate a problem, choose a method and check the result.

In October 2025, [Anthropic introduced Agent Skills](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills), a way to preserve and reuse professional expertise through instructions, scripts and supporting resources.

Why would an LLM trained on such a vast body of human knowledge need external descriptions of methods?

The study [Demystifying Agent Skills: Why They Work — Until They Don't](https://arxiv.org/abs/2608.14036) offers an answer. In 65.7% of the classified cases, skills provided procedural anchoring. They suggested an order of steps, a sequence of tools and intermediate checks. They supplied missing knowledge in only 4.5% of cases. Their main contribution was to help organize the use of intelligence already available.

Having a method does not ensure that an agent applies it appropriately. In 10% of runs with skills, the agent followed the guidance mechanically, missed a condition for applying it or ignored it.

This raises a distinct intellectual task that has received relatively little attention. Someone must determine what work is needed, choose and combine methods, assess whether they apply and reconsider the approach when circumstances change. This work, too, can be delegated to AI.

As agent systems develop, a succession of limitations comes into view:

- Powerful intelligence alone is insufficient.
- Automating execution is insufficient.
- Providing tools is insufficient.
- Providing methods is insufficient. We also need a system that exercises judgment in applying them.

## Why does artificial intelligence need methods?

In his 1991 paper [Cognitive Artifacts](https://www.researchgate.net/publication/213799289_Cognitive_Artifacts), Donald Norman made the point that **cognitive artifacts change the task a person performs, while the person’s own abilities stay the same.**

Norman considers this effect from two perspectives. From the performer’s perspective (the personal view), the nature of the work and the abilities it demands change. From the system view, the person and artifact together can accomplish more.

The review *Externalization in LLM Agents* applies this idea to agent systems as **representational transformation** — changing how a task is represented.

Try dividing 235,146 by 436.

- In your head, it is a difficult calculation.
- With long division, it is a task a fourth grader can do.
- With a calculator, a few keystrokes suffice.

Until recently, ChatGPT struggled to perform a calculation like this reliably. Today it can delegate it to Python.

The goal stays the same while the work required to reach it changes. Long division breaks the task into simple operations, paper holds intermediate results, and a calculator lets you delegate the computation.

Changing a task’s representation changes the abilities it calls for. It can make the result more reliable and reduce the cost of obtaining it. We can arrange to retrieve information we would otherwise have to reconstruct, select and adapt a known method we would otherwise have to reinvent, or call on a computing tool to do the arithmetic.

A method may even make the work more demanding while producing a result fit for further use. What matters is how effectively we obtain the result we need.

**We can make intellectual work more effective by transforming tasks to suit the strengths of the intelligence doing the work and the requirements the result must meet.**

## Methodological capital

Once we can describe, preserve and reuse a successful way of solving a task, we need not reinvent it each time we turn to AI. This idea underlies Agent Skills, but it extends well beyond any particular mechanism for giving an agent access to methods.

In this broad functional sense, I include **FPF (First Principles Framework)** and **DPF (Domain Principles Framework)** in the same class of resources. FPF organizes general principles and methods of engineering thought (meta-skills). DPF organizes the principles and methods of work in particular fields (domain skills). Together they give the performer a repertoire of ways to transform tasks into forms that are easier to solve and check.

By developing, selecting and refining methods for repeated use, we build **methodological capital** — a repertoire of methods whose reuse makes intellectual work more effective.

Its value depends on how well the methods help us obtain the results we need according to our principles and criteria. We also have to account for the cost of creating, maintaining, selecting and adapting the methods. The size of the library alone tells us nothing about its value.

Suppose I ask an agent to edit an article and give it WEP DPF, a framework of writing and editing principles. It brings together methods for editing meaning, structure and style. The agent reads the article, determines how much it may change and identifies what prevents the text from doing its job. A cumbersome sentence calls for one method, a break in the argument for another. After editing, the agent checks two things separately: whether it preserved the author’s meaning and whether it resolved the problems it found. Preserving meaning alone does not establish that the text has improved.

Here the methodology forms part of the external work environment. It provides ways of working. Choosing the appropriate methods and organizing their use remains an intellectual task in its own right.

## Cognitive scaffolding

In his 2006 article [Language, Embodiment, and the Cognitive Niche](https://doi.org/10.1016/j.tics.2006.06.012), Andy Clark examines the human ability to create external symbolic structures that stabilize and guide cognition.

We use our intelligence both to solve problems and to create environments in which we find it easier to think.

For AI, working documents, methodologies, instructions, models, tools and accumulated experience can serve as cognitive scaffolding. They shape the conditions under which the agent does intellectual work. Applying this analogy to engineering does not require us to settle the question of what it means for an LLM to think.

An AI agent is a stochastic performer whose behavior depends on its working context, available resources and feedback arrangements. By changing these conditions, we can change the quality and effectiveness of the work while keeping the model fixed. **That makes the organization of intellectual work an engineering subject in its own right.**

## When organizing work becomes part of the work

If AI can work with symbolic structures, we can ask it to build its own cognitive scaffolding. It can choose methods, create instructions, generalize from experience, develop its memory and improve the way it organizes work.

The authors of [Externalization in LLM Agents](https://arxiv.org/abs/2604.08224) consider self-evolving harnesses (§8.3). Changes may affect the operating rules of individual components, the organization of execution or the structure of the environment itself.

This gives us a recursive arrangement: intelligence is used to improve the organization of its own intellectual work. It also introduces a risk. A change the agent makes to its environment persists beyond the session. A faulty instruction recorded in memory or incorporated into a method will affect the work that follows. Changes to the environment therefore need to be checked before they are saved and must be reversible. Authority must be established in advance, including which changes the agent can make independently and which require human approval.

Looking up methods, retrieving information from memory, processing instructions and running additional checks also take time and computing resources. Too much methodology can make the work harder.

The principle of minimal sufficiency (§8.4 of the same review) calls for moving functions into the external environment when the benefits justify the costs. The skills study gives some indication of where the benefits are greatest:

- Environment setup errors almost disappeared with skills. Their share fell from 5.3% to 0.2%.
- Output-format errors became about half as common, falling from 7.4% to 3.2%.
- Algorithm errors changed little, from 8.3% to 7.4%.
- Verification without actually running the code also remained at a similar level, from 12.5% to 11.7%.

These figures come from terminal tasks using development tools. Their applicability to other kinds of work needs to be tested separately.

As models develop, the boundary between what the LLM does and what the environment provides may shift.

## Intellectual work engineering

We are used to thinking of progress in AI primarily in terms of advances in the mechanisms of intelligence. Another engineering subject is taking shape: the organization of intellectual work. The LLM, harness, context, methods, tools and memory are all means of supporting that work.

What counts in evaluating such systems is the quality of the results and the total cost of obtaining them. The number of methods, the complexity of the architecture and the agent’s degree of autonomy are inadequate measures on their own.

This is the field I study in the Instantiatio programme. EWR S34 puts it into practice as a research engineering environment. The agent is entrusted with determining what work is needed, choosing and applying professional methods, carrying out the work, checking the results and revising its next steps within the bounds of the assignment.

## Conclusion

The economics resemble those of processors and programs. Few can build models, while small teams and individual practitioners can develop ways of organizing work around them. If AI can also take on the intellectual work of organizing that activity, lowering the cost of organization could change which ways of working are most effective.

**The next task for automation is the intellectual work of organizing intellectual work itself.**

When the environment takes on the work of the harness and AI organizes the activity, you no longer have to be the harness. You still determine the intent and the criteria for fitness, and you retain the authority to accept the result.

**Intellectual capacity is a resource. The organization of intellectual work is the subject of engineering. Creating value is its purpose.**

## Glossary

- **LLM (Large Language Model)** — a language model that performs an intellectual transformation of its context.
- **Harness** — the environment that organizes an LLM’s work by forming the context, connecting tools and managing the use of inference outputs.
- **LLM agent** — a system that brings an LLM and a harness together to perform intellectual work.
- **Agent Skills** — a way to give an agent reusable instructions, scripts and resources for professional work.
- **Representational transformation** — a change in how a task is represented that alters the nature of the work and the abilities it requires.
- **Cognitive scaffolding** — external structures and resources that support and guide intellectual work.
- **Minimal sufficiency** — the principle of moving a function into the external environment when its benefits justify its costs.
- **Methodological capital** — an accumulated repertoire of methods whose reuse makes intellectual work more effective.
- **FPF (First Principles Framework)** — a repertoire of general principles and methods of engineering thought.
- **DPF (Domain Principles Framework)** — a repertoire of principles and methods for work in a particular field.
- **WEP** — principles of writing and editing, an example of a domain methodology.
- **EWR (Engineering Work Runtime)** — a class of agent environments for organizing and carrying out engineering work with AI, domain methods and feedback.
- **EWR S34 (Instantiatio Engineering Work Runtime S34)** — a research implementation of EWR.
- **MethodPack** — a repertoire of domain methods available to AI to select and combine according to the task.
- **Instantiatio** — the unfolding of intent through a model and activity into a working result that can be verified.
- **Intellectual Work Engineering** — the design and improvement of ways to organize intellectual work.
