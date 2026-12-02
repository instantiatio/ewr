# A system takes shape

*System Formation: from intention to realization in the age of AI*

[Русский](../ru/system-formation.md) · [Russian edition used for this translation](https://github.com/instantiatio/ewr/blob/1fd7c54686dc0292400e241d84dd4fd113e2d3c5/foundations/ru/system-formation.md)

> “We will understand these systems when we learn how to construct them.”

— **Stanisław Lem, *Summa Technologiae*** (translated from the Russian epigraph)

A sculptor begins with an idea and a material. They rough out the form, step back to judge its proportions, then return to the details. Sometimes they change tools. Sometimes the material itself suggests a solution that was never part of the original idea.

We can create engineered systems in much the same way. As we work, we clarify what we want to achieve, look at what we have so far and decide what to do next. Gradually, both the system and our way of making it take shape.

In an engineering project, requirements, architecture and a plan help specialists coordinate their work. Over time, carrying out the plan can absorb so much attention that it becomes harder to see when the system needs a different kind of work.

**System Formation proposes that we choose the work according to what the system needs as it takes shape.** AI opens up new possibilities here. An individual or a small team can draw on methods from several engineering disciplines.

## From intention to a working system

**System Formation is an engineering approach in which our understanding of the system as a whole — its purpose, use and current state — guides how we choose and revise the work.**

We can use this approach to create or change a software application, a physical product or an organization, for example.

The work starts with an intention. Someone sees a new possibility or a problem they want to solve. What the result should be and how to achieve it often become clear as the work progresses.

As we work, we learn how people will use the system. We refine its model, its functions and its structure, and build working components. Checks show how closely the result matches the original intention. Sometimes what we find gives us reason to reconsider the intention itself.

Consider a maintenance system for an office complex. The aim is to record every request tenants make and to fix faults promptly. As the work progresses, the team learns how requests relate to rooms and equipment. It clarifies how to plan maintenance, who assigns the work and who confirms the result. Those relationships are reflected in the model and the architecture. Testing a working scenario can reveal dependencies that went unnoticed at the outset.

Investigation, design, execution and checking can proceed in parallel. A part of the system that already works may suggest what the next part should be.

Formation can continue while the system is in service. Watching it operate helps us choose the next change. The current version can stay in use while that change is prepared and checked. Obligations to its users constrain both development and the introduction of the new version. For each change, we determine the result needed and the conditions under which the work is complete. The system itself can continue to evolve.

## Work follows the system

**What matters in System Formation is how we choose the next piece of work.** Often the team, roles and processes are defined in advance, and new tasks are assigned within that structure. When the system’s purpose, its state and the result needed determine the work, we can reconsider how the work itself is organized.

Iteration has a long history in systems engineering. [ISO/IEC/IEEE 15288:2023](https://www.iso.org/standard/81702.html) allows engineering processes to be applied iteratively and concurrently, and recursively to system elements.

For each new change, we decide who will do the work, which methods and tools to use and how to check the result. We retain ways of working that still serve the purpose and add what is missing. A step that is no longer needed for the result can be taken out of the plan.

In the inverse Conway manoeuvre, teams are structured to fit the desired product architecture. In System Formation, product architecture is one consideration in deciding how to organize the work. As the system takes shape, the tasks, methods, division of responsibility and ways of checking can all change.

## Whole engineering context

A sculptor can see the form as a whole. To judge the state of an engineered system and decide what to do next, we have to connect evidence from different sources. Requirements describe what is expected of the system. Models, code and the components themselves show how it is put together. Test results show what has actually been checked.

A **whole engineering context** is a connected account of the system and the conditions under which it is created and used. It helps us see what work is needed and what consequences it may have.

For example, it matters which user need prompted an architectural decision, which components embody that decision and what would be affected if it changed. To trace those connections, we distinguish what was wanted, what was assumed, what was decided and what actually happened.

The information can be kept in different places. When a decision is due, it is enough to recover the connections that matter to that decision. If an unknown dependency could change the decision or make an action impermissible, we investigate it or limit the work that depends on it.

First we need to understand which condition for using the system is still unmet, how we know that and what result would help. We may need to change the system itself, find something out, reach agreement on a decision or use something that is already available. We then choose the next useful step in light of who can do the work, the methods and resources available, and the authority to act.

A new customer cannot submit a request without a contract number. An obvious first idea is to make the field optional. But the server checks the number too. Submitting the form starts work on an order, and that work can begin only after a contract has been concluded.

The team needs to determine how to accept requests from new customers before a contract is in place. AI can explore the options. The product owner chooses how the system should behave. That choice determines what to implement and check.

If a preliminary enquiry form already exists and customers are being sent to the old form, directing them to the right one is enough.

**The same symptom calls for different work depending on the state of the system.** The work changes the system, and its results help us see which step is needed next. A clarification from a user, the outcome of a check or new information may give us reason to revisit the decisions and actions they bear on. We continue to use earlier results for as long as they suit the work at hand.

## Professional expertise in an engineering project

Each engineering function calls for its own methods, whether we are analysing how a system will be used, designing its architecture, implementing it or checking it. These functions are usually distributed among specialists. A single AI can perform several functions if its capabilities and tools are sufficient for the required quality and the context gives it an understanding of the system. Each function has its own requirements for the result it produces.

**The person determines what they want to achieve, what makes the result valuable, which criteria matter in judging it and what can be entrusted to AI.** Within the assignment, AI determines what work is needed, chooses and applies methods, carries out the work and checks the result. The person retains authority over any decision they have not delegated.

If the task calls for particular expertise or an independent check, we arrange for it separately. Bringing in a second AI cannot, by itself, guarantee an independent check.

When one participant can perform several functions, fewer handovers and agreements may be needed. That opens up the possibility for small teams to create systems that once required a more complex organization.

## When the organization itself takes shape

In the customer request example, the product is the **System of Interest**. The team, its methods, knowledge, tools and ways of working together make up the **Enabling System**. Work on the product may reveal a need to change that enabling system.

Suppose that to continue development we need to understand why the team made an architectural decision. If the reasons were recorded, finding them and relating them to the decision is enough. If the basis for the decision was never established, we need to investigate. If the team regularly loses the reasons for its decisions, it is worth looking at how it records and communicates them.

The team could then change how it communicates architectural decisions and check whether the next person or AI to take up the work can recover the reasons and carry on. In a project involving several teams, work can stall at a handover. In that case, we check whether a change in authority or in how results are handed over would help.

Applying the same principle to the formation of the enabling system is **Recursive System Formation**. We look at the work the enabling system is needed for, what in its current organization gets in the way and what change might help. We choose and check the change against the engineering work it should make possible or improve. The change itself must stay within the authority granted. In iEWR, development of the environment itself begins with a direct assignment from a person.

An iEWR experiment tested whether the environment’s self-development could continue after a change of architecture. In a project started on version 6.0.8, AI organized the development of a new architecture. The published version 7.0.6 was then deployed in a separate project. There, AI was assigned further work on the environment and organized the changes and checks. A person set the goals, made the consequential decisions and authorized the release. The result was the publication of version 7.0.8. In this case, the new instance retained the capacity for self-development.

## From a principle to new possibilities

The **Instantiatio** research programme explores possibilities, assesses their value and selects ideas to bring into being. **System Formation** helps determine what work is needed for an intention to become a working system. **AI-native-first** proposes organizing the work with AI’s engineering capabilities in mind.

**EWR (Engineering Work Runtime)** is a class of environments for organizing engineering work. They provide the means to carry out the necessary work, check the result and continue as the system changes. I am developing one such environment, **iEWR (Instantiatio Engineering Work Runtime)**, as a research implementation of System Formation. In it, AI reconstructs the whole engineering context, determines the work needed, selects methods and, where necessary, adapts or develops them.

New knowledge about the system can change the work plan. The result of that work can change the intention itself.

## The main research hypothesis

**AI capabilities and new ways of organizing engineering work may weaken the link between the complexity of a system and the complexity of organizing the work to create it.**

With a simpler organization, some costs may shift to the engineering environment. We need to account for the costs of methods, infrastructure, maintaining context, checking and making corrections. Some tasks still require physical actions, independent expertise or the involvement of outside organizations.

The hypothesis needs testing on real projects. For each way of working, we need to know how well the result serves its purpose, which constraints applied and what the entire effort cost. To compare organizational complexity, we look at how many participants were needed, which pieces of work depended on one another and where results had to be handed over or agreed on.

Even a useful, technically feasible idea may have stayed on paper because it was too difficult to bring together people with the necessary expertise and organize their work. Such ideas deserve another look.

Let us return to the sculptor. The form gradually emerges in the material and suggests the next step. We can work on an engineered system in much the same way. The work is complete when the result has the properties it needs and the obligations that go with it have been met.

**Which ideas that were once beyond our reach can we now bring to life?**
