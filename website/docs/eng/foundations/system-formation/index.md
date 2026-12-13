# System Formation

A sculptor roughs out a figure, steps back and studies its proportions. Up close, it seemed time to work on the details. From a distance, the sculptor sees the outline needs work first. Sometimes the material itself suggests a solution the sculptor never envisaged.

**System Formation is an engineering approach in which our understanding of the system as a whole — its purpose, use and current state — guides how we choose and revise the work.**

[Read the full essay](https://github.com/instantiatio/ewr/blob/main/foundations/eng/system-formation.md)

## Work follows the system

Whether we’re building an application, a physical product or an organization, we rarely start with a complete design. As we discover how people will use it, we refine the requirements and architecture. Early prototypes reveal hidden dependencies. The system and our methods take shape together.

Suppose a trial makes one planned task redundant and exposes a gap in the team’s expertise. It may be time to revise the plan and bring in a specialist.

Many approaches use iteration. System Formation asks a particular question after each significant discovery. **What does the system need now to serve its purpose?**

## Whole engineering context

A sculptor can step back and see the whole figure. How can we do that in engineering?

Requirements describe what people expect. Models, code and working components show how the system works. Tests tell us which properties we have verified. A **whole engineering context** connects these sources to each other and to the conditions under which we build and use the system.

Before revisiting an architectural decision, ask what prompted it, which components embody it and who a change would affect. Even if the records are scattered, we need those connections in time to decide.

## One symptom, different work {#one-symptom-different-necessary-work}

A new customer cannot send an inquiry without a contract number. Why not make the field optional?

The AI agent traces the request and discovers that the server also checks the number. Submitting the form starts order fulfillment, which requires a signed contract.

How should the company handle inquiries before a contract exists? AI can explore options. Suppose the product owner chooses to route inquiries to sales. Did the sales representative receive the message? Did fulfillment start prematurely?

What if a form for prospective customers already exists, but the site links to the wrong form? Fixing the link and retracing the customer’s steps may suffice.

## Professional functions and performers

This work involves business analysis, application analysis, implementation and testing. Each function has its own methods and quality criteria. An AI agent with sufficient knowledge, context and tools can perform several of them.

People set the goal, define what matters and decide what to delegate. Within those bounds, AI chooses and applies methods, organizes the work and checks the result. Specialist expertise or independent verification may require separate arrangements. A second agent alone cannot guarantee independence.

## When the organization itself changes {#forming-the-supporting-system}

Suppose the team cannot explain why the form triggers fulfillment. If someone recorded the reasoning, find it. If nobody established the rationale, investigate. Repeated losses might warrant changing how the team hands over decisions. Can the next person recover the reasoning?

[DEC](/ewr/eng/foundations/dec/) explores when to recall a previous decision and how to check whether it still applies.

Here the application is the **system of interest**. The team, its methods, knowledge, tools and coordination form the **enabling system**. Applying the same approach to that system is **Recursive System Formation**. We judge the change by the work on the product it enables or improves.

An [iEWR experiment](/ewr/eng/cases/recursive-system-formation/) tested whether the environment could continue developing itself after an architectural change. The team installed release 7.0.6 in a separate project. A human delegated further changes and checks to AI, made the key decisions and authorized publication of release 7.0.8.

## A research hypothesis

**A complex system may not need a comparably complex organization to build it.** Assigning several functions to one agent may reduce handoffs and approvals. Some costs may shift to methods, tools, context maintenance, verification and corrections.

To test this hypothesis, compare ways of organizing work on real projects. [Intellectual Work Engineering (IWE)](/ewr/eng/foundations/iwe/) helps frame the comparison. How well did the result serve its purpose? What did it cost in total? How many participants were involved, who depended on whom and which decisions required agreement?

## Place in Instantiatio

[Instantiatio](/ewr/eng/foundations/instantiatio/) studies how intent becomes reality. [AI-native-first](/ewr/eng/foundations/ai-native-first/) helps decide what to delegate. System Formation connects the choice of work to the state of the system. [EWR](/ewr/eng/foundations/ewr/) provides the environment for carrying it out.

Think back to ideas you set aside because assembling and coordinating a team seemed too difficult. **Which could you bring to life now?**

[Try EWR S34](/ewr/eng/try/) · [How EWR S34 works](/ewr/eng/how-iewr-works/) · [Русский](/ewr/ru/foundations/system-formation/)
