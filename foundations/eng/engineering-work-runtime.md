# EWR — an environment for engineering work

*The fourth foundation of Instantiatio*

[Русский](../ru/engineering-work-runtime.md) · [Russian edition used for this translation](https://github.com/instantiatio/ewr/blob/1fd7c54686dc0292400e241d84dd4fd113e2d3c5/foundations/ru/engineering-work-runtime.md)

## 1. Purpose and audience

Between an idea and a working system lies engineering work. Someone must understand the problem, choose ways to solve it, acquire the necessary knowledge, carry out the work and check the result. Complex systems call for a range of professional skills and tools, and for participants who can coordinate their actions.

**Engineering Work Runtime (EWR)** is a class of products comprising engineering environments that help organize and carry out this work using AI, domain methods and feedback. What makes an environment an EWR is the function it serves. The architecture of a particular product supports that function.

**EWR is intended primarily for someone** who has an idea, a broad outlook and a good understanding of their field. They can identify what makes the result valuable and judge whether it is fit for use. They might be an entrepreneur, an engineer, a researcher or a manager.

This person need not master every engineering method or carry out every specialist task personally. They can explore solutions together with AI or assign it a result to deliver within agreed bounds. EWR supports both ways of working.

**The purpose of EWR is to extend what a person or an engineering team can accomplish, so they can deliver complex results without having to recreate a conventional organization of specialists.** The capabilities of AI matter, as do the quality of the result, responsibility for it and the full cost of achieving it.

## 2. From an AI agent to an engineering environment

An AI agent today can investigate problems, design solutions, write programs, perform calculations and use tools. For a small, self-contained task, these capabilities are often enough.

Engineering work, however, can extend across several results or AI sessions. Requirements change, decisions are refined and different participants carry out the work. They need to understand why a piece of work is being done, which information and methods it draws on, what the person or agent doing it is authorized to do and which results have actually been obtained.

Suppose an agent has prepared a software change and successfully run the tests. Whether the change can go into service is still an open question. Which properties were checked? Which conditions for use still need confirmation? Who has the authority to approve a release?

**EWR connects engineering decisions with methods, authorized actions, actual results and the grounds for continuing the work.**

This need not require an additional program running on top of the AI agent. The agent can organize much of the work itself using instructions, methods and available technical resources.

EWR’s particular task is to make these capabilities work together while allowing the process to vary with the project.

## 3. How the environment works

EWR environments bring several elements together:

- **The AI agent** investigates the situation, reasons about it, selects methods, determines what work is needed and carries out authorized actions.
- **Domain methods** supply professional ways of solving problems, the conditions under which they apply and ways to check the results.
- **The agent environment (ADE)** provides the technical means to work with files, programs, computations, data and external services.
- **Project resources** preserve source information, models, decisions, results, checks and the materials needed to continue the work.

EWR organizes their use together in light of the assignment, the authority granted and the current state of the work.

In iEWR, a research environment in this class, **FPF provides the methodological basis, MethodPack the repertoire of applied methods, and Dynamic Method Generation (DMG) the means to find, reuse, adapt and create the methods the work calls for**. A DPF (Domain Principles Framework) can serve as a related domain source. Other EWR environments may use other suitable sources of methods.

**An important principle is to use the capabilities of AI, applicable methods and existing tools when they are sufficient for the work, without building another mechanism.**

EWR therefore has no inherent need for a universal software engine of its own, a mandatory scheduler or a collection of specialized agents. Additional components are needed when the required quality, control or technical constraint cannot otherwise be achieved.

## 4. Organizing the work as it proceeds

The word *Runtime* means that engineering work can be defined and reorganized while it is being carried out.

The person sets the intention and the limits of independent action. AI uses the available context, selects suitable methods and determines what is needed to obtain the result. New information, decisions and checks can change what work follows.

**System Formation** is well suited to this. It is an engineering approach in which an understanding of the purpose, use and state of the system taking shape determines the work needed. System Formation explains the basis for choosing the work. EWR provides the environment for organizing and carrying it out.

There is no sequence of stages that every task must follow. An action that is understood and authorized can be taken directly. When several interdependent tasks need coordination, draw up a plan. If a suitable solution already exists, it can be reused.

Drawing up a plan does not commit anyone to carrying out every item regardless of what changes. A result may show that no further work is needed, that the earlier method is unsuitable or that further investigation must come first.

**The required result takes precedence over any preset sequence of actions in determining how the work is organized.**

## 5. Autonomy and control

EWR is designed for AI that can carry out intellectual work independently. An assignment can include choosing methods, exploring alternatives, preparing decisions and delivering engineering results, as well as performing individual operations.

The **mandate** bounds that independence. It comprises the assigned task, permitted actions, constraints and authority.

The person can take an active part in the work or delegate a substantial share of it. Decisions they have not delegated remain theirs. If a consequential trade-off must be made, the goal needs changing or an action requires authority beyond the mandate, AI returns to the person with the question, the options and their consequences.

While it awaits that decision, authorized work that is independent of it should continue.

**The ability to perform an action, the authority to perform it and the fitness of the result for use are three distinct matters.**

Access to a tool does not authorize every use of it. A written instruction alone cannot guarantee that a prohibition will be observed. Where violation of a constraint is unacceptable, enforce it by technical means.

Control works through results and feedback. AI carries out the work, checks what it has obtained and adjusts what it does next. The depth and independence of the check depend on the intended use and the consequences of a possible error.

**The aim is to give the AI enough independence to do the work while retaining control over consequential decisions and their effects.**

## 6. Continuity and development

An engineering project may span weeks or months. The AI models, tools, participants and working conditions may all change in that time.

To resume after an interruption, the essential basis for the work must remain accessible. This includes the assignment in force, decisions taken, the sources and editions used, work actually performed, results of checks and open questions.

The entire project history need not reside in one agent’s memory. Whoever takes over must be able to recover the context they need and understand which work can continue.

It is especially important to distinguish a missing confirmation from an action that never took place. If the response from an external system is lost, the operation may already have occurred. Before repeating a consequential action, establish its actual outcome.

**The continuity of engineering work matters more than the continuity of any single AI session.**

EWR environments can support replacing models, adding methods and technical resources, and working with one participant or several engineering teams. The necessary connections between their decisions, authority and results must be preserved through these changes.

The enabling environment can itself become the subject of engineering work. If its methods, tools or organization get in the way of the needed results, they can be changed under a separate, authorized assignment.

EWR can thus support the creation of systems and the development of the ways we create them. Improving the environment itself, however, should not become an end in its own right.

## 7. EWR in the Instantiatio programme

EWR is one of four distinct and interrelated foundations of the Instantiatio research programme.

**Instantiatio** investigates how an intention is realized through models, activity and verification of the result.

**AI-native-first** sets out principles for organizing activity in light of the capabilities of AI.

**System Formation** offers an engineering approach to shaping systems and the work needed to create them.

**EWR** is a class of engineering environments for organizing, carrying out, checking and continuing that work.

**iEWR (Instantiatio Engineering Work Runtime)** is a working research environment in this class. It allows us to test architectural decisions and the interaction of the four foundations on engineering tasks.

Their combination motivates the main research hypothesis: **advances in AI and new ways of organizing engineering work may weaken the link between the complexity of a system and the complexity of organizing the work to create it.**

Engineering complexity remains. Some work shifts into methods, tools, maintaining context, checking and making corrections. Results should therefore be assessed for fitness, total cost and conditions of use, in comparison with other ways of organizing the work.

Counts of automated operations and degrees of AI autonomy are secondary to the main question.

**What matters is which systems and results a person or a small team can bring within reach by organizing engineering work differently.**
