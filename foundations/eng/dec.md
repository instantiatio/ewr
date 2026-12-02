# DEC — managing experience and attention in the Cognitive Symbiote

*Dynamic Engram Control · S3S4Memory · Conceptual model · Edition with a refined research focus · 19 November 2026*

[Русский](../ru/dec.md) · [Russian edition used for this translation](https://github.com/instantiatio/ewr/blob/1fd7c54686dc0292400e241d84dd4fd113e2d3c5/foundations/ru/dec.md)

## In brief (TL;DR)

**DEC (Dynamic Engram Control)** is a conceptual model for managing acquired experience and attention in the human–AI Cognitive Symbiote. We are investigating how AI might learn from working with a person, recall what matters on its own initiative and use earlier findings to tackle new tasks.

The concept has two parts: **S3S4Memory, an external long-term memory for acquired experience**, and **DEC, the mechanism that connects that experience to current work**.

S3S4Memory stores engrams. These are information objects that preserve findings and ways of working, the conditions under which they apply and links to the episodes from which they arose. Engrams can be linked to show how one finding supports, refines, generalizes or contradicts another, or provides an exception to it.

For comparison, **ChatGPT memory** helps take account of information about a person, including their preferences, interests and important circumstances in their life and work. **iEWR project materials** record the results of joint activity, including documents, decisions, methods and other artefacts. **S3S4Memory** is intended to accumulate experience that can be carried from one working situation into another.

Once retained, experience still needs to be recalled at the right moment and applied appropriately. The proposed **DEC** mechanism addresses this through selective attention in three directions:

1. **To the present — acquiring experience.** What is happening now that is worth keeping for future work?
2. **To the past — recalling experience.** Which earlier findings matter now, under what conditions do they apply, and when is it worth revisiting the original episodes?
3. **To the person — managing attention.** When should the agent involve the person immediately, when should it wait for a better moment, and when does it have the authority to use the experience independently?

For example, an agent might recall a past mistake, notice a forgotten constraint, suggest a different engineering method or initiate an additional check without a separate instruction to consult memory.

DEC distinguishes **long-term memory from the LLM’s working context**. S3S4Memory retains experience across sessions. Only the information and grounds needed for current work enter the working context. Within iEWR, the intended primary uses of recalled experience are in **Context Formation (CF)** and **Dynamic Method Generation (DMG)**, where it can influence how a task is understood and which methods are chosen.

The concept is independent of any particular technology. Implementations could use RAG, graph structures, vector indexes, MCP or other means. S3S4Memory is being designed as a portable store of experience (a *memebase*) that different models and agent environments could eventually use.

**DEC’s research focus** is how to organize the acquisition and recall of experience together, bring that experience to bear on engineering work and manage demands on human attention. The individual mechanisms have known precedents. We are investigating whether combining them improves the quality of sustained human–AI work compared with existing approaches to agent memory.

**Current status.** AI identifies candidate engrams and proposes saving them. A person decides whether to save them. Recall on the agent’s own initiative is under experimental study. Autonomous saving and updating of engrams, more advanced attention management and transfer of experience between agent environments remain research tasks. Engineering trials have yet to establish the effectiveness of DEC as a whole.

---

## I. The idea

### The problem — from storing information to acquiring experience

LLMs can already participate in complex intellectual work, including investigating problems, designing systems, developing software and applying professional methods. Their actions, however, depend largely on the working context available at the time.

Over a long project, a person and AI gradually acquire experience. They learn which solutions work, what conditions give rise to errors and which approaches help with similar tasks. When they move to a new session or project, that experience is often lost to subsequent work. Even with the history intact, the agent may fail to notice that an earlier finding matters to a decision it is making now.

Conversation histories, documents and knowledge bases can be indexed and searched. These tools provide access to information. Acquiring experience takes something further: drawing a transferable lesson from what happened, preserving the conditions under which it applies and using it at the right moment in a new situation. This is the problem we are investigating in DEC.

### DEC and S3S4Memory

**DEC (Dynamic Engram Control)** is a conceptual model for managing experience and attention in the human–AI Cognitive Symbiote.

Two interrelated components underlie the model:

- **S3S4Memory** is an independent, external memebase. It represents acquired experience in **engrams**, information objects that connect a finding or method with the circumstances that gave rise to it, its conditions of applicability and the original episode. Engrams can also retain meaningful relationships between findings, such as support, refinement, exceptions and contradictions.
- **DEC** is the proposed mechanism that connects accumulated experience to current activity. It determines what deserves to be kept, when to consult memory and how to use the experience recalled.

We distinguish **memory** from **working context**. Memory retains experience beyond an individual task. Context contains the information and grounds the work needs now. There is therefore no need to keep the entire S3S4Memory corpus in the model’s context window. In iEWR, Context Formation (CF) forms the working context, while Dynamic Method Generation (DMG) selects and develops ways of working. In the intended architecture, DEC supplies recalled experience to both functions.

### Selective attention

The central idea in DEC is **selective attention to the present, to the past and to interaction with the person**.

1. **To the present — acquiring experience.** Work produces far more information than is worth retaining. DEC is intended to identify findings and ways of acting that are likely to have future value, taking into account the person’s goals and preferences, the state of the project and the feedback received.
2. **To the past — recalling experience.** A new task, a change in conditions or an intermediate result may give the agent reason to consult memory without an explicit request. Before it uses what it finds, it should check whether the experience applies.
3. **To the person — deciding when to intervene.** DEC should determine whether past experience warrants contacting the person immediately, ahead of a consequential decision, or whether the signal should wait for a better moment. Where authorized, the agent can take the experience into account on its own. None of these decisions extends its authority.

Here attention is a functional principle for selecting what matters and deciding when to act. The concept does not seek to reproduce the neurobiology of human attention.

### Cognitive initiative and the research objective

In the intended model, recalling experience on the agent’s own initiative sets further reasoning in motion. It might check a forgotten constraint, compare earlier cases, propose another method or notice that an earlier solution no longer fits. The question is whether this changes the quality of the work. The number of memories retrieved tells us little about that effect on its own.

We consider a continuous loop: **activity → identifying experience worth retaining → memory → recall → reasoning and action → feedback**. The loop allows new results to refine engrams and their conditions of use. Independent selection of experience, revision of memory and agent initiative remain functions under investigation. Their inclusion in the loop does not establish that DEC can already perform them.

The concept is technologically independent. RAG, vector indexes, knowledge graphs, MCP and other means are possible. S3S4Memory is being designed as a portable resource that different models and agent environments could access, subject to access rules. The specific technologies and conditions for integration are architectural questions.

**DEC’s particular research focus** is how to organize selective acquisition and recall together, how experience influences the understanding of an engineering task and the choice of methods, and how to manage demands on human attention in sustained human–AI work. Individual mechanisms have engineering precedents. The research concerns what they achieve together, without assuming that each is novel in its own right.

**Main research hypothesis.** This arrangement may improve the quality of engineering decisions relative to existing approaches to agent memory without requiring changes to the underlying LLM’s weights. Testing the hypothesis requires accounting for errors of transfer, the cost in human attention and the full cost of obtaining the result.

---

## II. Acquiring and organizing experience

### Selection — what is worth retaining?

Working together, people and AI make decisions, encounter errors and unexpected constraints, and discover new ways of acting. Some information is needed only for the task at hand. Other findings may prove useful many sessions later or in another project. Acquiring experience means noticing these findings and representing them in a form that can be used again.

Selection depends on where attention is directed. The person’s goals and preferences, the state of the project, the nature of the problem and feedback all help in judging the future value of a finding. Its value need not be proportional to the scale of the event. A small comment made while editing an instruction may prove more useful than a long discussion.

We cannot know in advance whether a finding will apply in the future. Selection must therefore take into account both the current task and the possibility that the finding will carry over to other circumstances. Keeping everything indiscriminately increases the size of memory without ensuring its usefulness.

**In the current experiment, a person decides what to save.** Independent identification and selection of experience by DEC are under investigation. The selection criteria should take account of the person’s goals, the history of the work and the feedback received. Writing to memory and changing it remain subject to the permissions granted.

### The engram as an information object

S3S4Memory represents acquired experience in engrams. An **engram** connects a transferable finding or way of working to the circumstances in which it was acquired and might be applied.

It must therefore preserve four things:

- **Acquired experience.** A finding, regularity or way of acting that is worth using again.
- **Conditions of applicability.** The circumstances on which the usefulness of the finding depends.
- **Recall cue.** Features of a situation that suggest it is worth revisiting this experience.
- **Provenance.** A link to the original episode and to the grounds for the finding.

These are functional requirements for the information object. They do not prescribe a field schema. The original episode preserves the details of what happened. Returning to it makes it possible to check a generalization when a consequential difference appears in a new situation.

### An example of acquired experience

While working on the nine AI-native-first principles, we discussed how to shorten a rule without losing a condition that affects what someone actually decides. The episode suggested a checking method that might transfer to other tasks.

Here is a simplified representation of the engram. The actual discussion was more involved.

**Engram: Checking the short form of a principle**

**When to recall it.** We are shortening a rule for a quick reference that someone will use to decide what to do.

**What to do.** Take one practical example and apply both wordings to it. If they lead to different decisions, put the condition that changes the choice back into the shorter version.

**Where the finding came from.** In the nine principles, we refined “AI does the work by default” to “the first option we consider is to assign the work to AI.” Before actually assigning it, we must assess capabilities, risks, costs and authority.

The engram records a check that can be tried when preparing procedures, instructions and specifications. Whether it transfers usefully depends on whether the shortened wording affects subsequent actions.

### Semantic relationships between engrams

Engrams can form a connected body of experience. Their relationships reflect how knowledge accumulates and extend beyond similarity of subject matter:

- **Support.** One finding provides grounds for another.
- **Refinement.** New experience makes an earlier finding or its conditions of use more precise.
- **Exception.** A case has been found in which an earlier approach does not work.
- **Contradiction.** Findings from different episodes conflict and require investigation.
- **Generalization.** Several cases provide grounds for a broader conclusion.

For example, an engram about shortening rules could be linked to experience in preserving consequential conditions during editing. Another case might clarify the difference between a necessary and a sufficient condition. Experience with instructions where errors carry serious consequences might show when the check needs to be more rigorous.

The links serve to recover the grounds for a finding and its limits. Experiments must establish which relationships improve subsequent use of experience and when the extra structure is unnecessary.

### How acquired experience develops

New results may confirm an earlier finding, refine its applicability, reveal an exception or call the original generalization into question. S3S4Memory must therefore allow engrams and their relationships to be revised.

During revision it is essential to distinguish **the original episode**, **the conclusion drawn from it** and **a subsequent interpretation**. Otherwise an assumption can quietly acquire the status of an established fact, or the record of an error can disappear when its conclusion is corrected.

How to update memory, preserve provenance and determine when DEC may revise experience independently remain research questions.

---

## III. Recalling and applying experience

### Cues for recall and the five questions DEC asks

Experience may be needed many sessions later, for a different task or in another project. DEC must therefore recognize occasions to consult memory in the course of work, without a separate request to recall an earlier case. A new assignment, a change of conditions, an intermediate result, a contradiction or an impending decision can all serve as cues.

Suppose an agent is asked to shorten an engineering rule. In the intended scenario, this cues recall of the engram “Checking the short form of a principle.” The agent can then check whether the shorter wording loses a condition that changes what someone would do.

In DEC’s conceptual model, recall involves five related questions:

1. **Is there a reason to consult experience?** The current task, the course of the work, new information and decisions still to be made all matter. Some changes warrant no search at all.
2. **What experience might help?** The query to S3S4Memory draws on the question at hand, the circumstances of the task and the recall cues associated with engrams. The search may concern an individual finding or a connected body of experience.
3. **Does the experience apply?** Compare the conditions of the earlier case with those of the present one. If the grounds are insufficient, recover the original episode or investigate the differences.
4. **What could it change?** Experience may clarify the task, reveal a constraint, influence the choice of method or suggest a further check.
5. **How and when should it be used?** Decide whether the agent can act on the experience independently, whether the person needs to participate and how urgently to involve them.

These are judgements to be made. Their order can vary. Checking applicability sometimes calls for another search. A newly discovered constraint may change how urgently the person needs to be contacted. If no suitable experience is available, there is no need to keep searching or to load engrams into context merely to have retrieved something.

### Checking applicability and recovering the grounds

Similarity of subject matter does not guarantee that a method will transfer. What matters is which conditions made an earlier finding useful and which differences could change the result.

An engram about checking concise wording may be unnecessary when editing an advertising headline. When shortening equipment operating instructions, however, losing one condition can have serious consequences and warrant a more rigorous check. Matching words in the two tasks cannot establish that distinction.

Depending on the circumstances, experience may apply directly, need qualification or prove inapplicable. When in doubt, the agent can revisit the original episode, check missing conditions or decide against transfer. Even a conclusion that cannot be applied directly can help by drawing attention to a question or risk worth investigating.

One engram may provide sufficient grounds. In a more complex case, DEC consults related engrams to recover supporting reasons, refinements, exceptions or contradictions. The semantic relationships between engrams then help test a new decision. The necessary conclusions and grounds can enter working context without loading the entire structure, provided the source can still be revisited.

### How experience influences the work

The purpose of recall is to change subsequent reasoning when there are grounds to do so. It may raise a further question, reveal a constraint, suggest another approach or call for a check. In the intended integration with iEWR, recalled experience feeds into **Context Formation (CF)** and **Dynamic Method Generation (DMG)** to refine the basis for the work and inform the choice of methods.

For example, in the intended design scenario, DEC recalls a case in which a locally successful solution broke a dependency between components. This prompts the agent to check a similar dependency before implementation. Remembering the earlier error does not establish that it will recur.

This gives rise to **cognitive initiative**. The agent finds a reason to think further that was not explicit in the assignment. Its value depends on how that reasoning affects the outcome. A count of retrieved engrams cannot establish it. Recall grants no additional authority. Changing a goal, making a consequential trade-off or acting outside the assignment requires a decision by an authorized participant.

### Managing demands on human attention

Useful information can arrive at the wrong moment. Interrupting complex work costs the person the effort of recovering their train of thought. Delaying an important signal can lead to a bad decision. DEC should weigh the significance of the information, the consequences of delay, the work in progress and whether the agent can act independently.

Three possible responses are under study:

- **Raise it now.** If the newly identified constraint could affect the next consequential decision, report it before the decision is made.
- **Return to it later.** If the information will be needed at the next stage, keep a reminder to raise it at a natural break. Check its relevance again before presenting it. The situation may have changed or the question may already be settled.
- **Use it without interrupting.** If the agent is authorized to act on the experience itself, for example to check the wording of a draft, it can take that intermediate step without distracting the person.

These responses describe intended behaviour. The cost of interruption depends on the work in progress. Fewer messages alone do not establish that the interaction has improved.

### Feedback and refinement of experience

After recall, distinguish three events: **an engram was found**, **its finding was used**, and **suitable evidence confirmed that using it was beneficial**. The first two do not establish the third. Even successful completion of the task is insufficient on its own to attribute the result to memory.

New experience may confirm a finding, refine its conditions of use or reveal an exception or contradiction. For instance, if checking short formulations proves useful in a new class of engineering instructions, the scope of applicability can be revised. If the check repeatedly contributes nothing in certain tasks, its recall cue may need refining.

In the intended model, feedback refines the criteria for attention: which events to retain, what to recall and when to contact the person. Changes to engrams must preserve the provenance of findings and distinguish confirmed results from assumptions. Independent changes remain subject to the authority granted for working with memory.

---

## IV. Architecture and application

### Division of functions

The DEC architecture distinguishes three components. **S3S4Memory stores acquired experience, DEC connects it to current activity, and the person or AI carrying out the intellectual work uses it within the assignment.** Each component can develop independently, provided the necessary interfaces remain in place.

S3S4Memory is an external memebase of engrams and the semantic relationships between them. To reuse experience later, the system must preserve its provenance, conditions of applicability and history of changes. DEC uses information about current work to consult the memebase and pass relevant findings and their grounds to whoever is doing the work.

This division lets experience accumulate across sessions without loading the entire corpus into the LLM’s context. When the model or agent environment changes, the corpus is preserved independently of the agent that uses it. Whether the experience can be put to work depends on the quality of integration with the new environment.

### Integration with iEWR

iEWR is a research engineering environment in the Engineering Work Runtime (EWR) class. In the proposed architecture, DEC complements the seven functional areas of iEWR while preserving their purposes.

| iEWR area | Relationship to DEC and acquired experience |
|---|---|
| **CF — Context Formation** | **Direct connection.** Supplies the working question and task circumstances. Receives recalled experience and the grounds needed to form context. |
| **SF — System Formation** | **Indirect influence through CF.** Experience can clarify the understanding of the system taking shape and the work it requires. Determining that work remains the function of SF. |
| **DMG — Dynamic Method Generation** | **Direct connection.** When selecting or developing a method, uses information about previous applications of methods, their conditions, limits and results. |
| **EG — Execution Governance** | **Indirect influence.** Current authority and constraints determine which actions are permissible. Consulting experience leaves both in force. |
| **WEC — Work Execution & Continuation** | Handles execution. In the proposed arrangement it writes engrams to S3S4Memory once saving has been confirmed, and records their use. |
| **RAF — Result Assurance & Feedback** | **Indirect influence.** Results of checks may provide grounds for refining memory through the designated feedback loops. |
| **HI — Human Interaction** | The channel for proposing that experience be saved, presenting significant signals and receiving human decisions. When to contact the person depends on the signal’s relevance and the conditions of current work. |

DEC interacts directly with CF, DMG and S3S4Memory. Interaction with the person goes through HI. Under the proposed arrangement, WEC carries out confirmed writes and records use. The design envisages no direct control of SF, EG or RAF by DEC.

In particular, **methods and experience of applying them provide distinct grounds for action**. FPF, MethodPack and other sources may supply methods. Engrams can supply information about how those methods worked in particular circumstances. DMG takes both into account when choosing how to proceed.

### Authority, writing to memory and feedback

A finding recalled from memory may suggest a different method, an additional check or a change of plan. Decisions to change a goal, make a consequential trade-off or act outside the assignment follow the rules of Execution Governance and, where necessary, are made by a person through HI.

In the current experiment, a person decides whether to save an engram. The intended integration routes a proposal through HI and the confirmed write through WEC. Independent selection and revision of experience remain under investigation. Permissions to perform them must be specified separately from read permissions.

For feedback, it is useful to record whether experience was found, whether it was used and how the work turned out. **A record of use is insufficient to establish benefit.** Benefit is assessed through comparative trials. Information about outcomes may provide grounds for later refinement of engrams, provided the provenance and conditions of revision are preserved.

### An independent, shared memebase

S3S4Memory is being designed as a portable resource independent of any one LLM or agent environment. The intended architecture allows for a standalone server with access controls. One envisaged integration would allow Claude Code, Codex and ChatGPT to consult the same set of engrams for a shared project.

Access to the server is only one part of making DEC work. The integration must convey what matters about the current task, allow experience to be recalled and bring it into subsequent work. The depth of integration depends on the capabilities of the particular environment. MCP, APIs or other interfaces could be used for exchange. Storage and search could use databases, graph structures, vector indexes or combinations of these. The concept does not prescribe a technology stack.

The concept sets no fixed upper bound on the size of the memebase. Practical limits on storage, search, cost and maintenance still apply. The amount of experience retained is independent of the size of the context window available to the agent doing the work.

Sharing memory brings additional requirements concerning access rights, confidentiality, engram versions, concurrent writes, contradictions and the difference between local and transferable experience. For example, a constraint that one agent discovers in a component might help another agent, but its applicability and permission to share it must each be established. Rules for reconciling changes and handling conflicts are part of the architecture under design.

### Areas of application

DEC is intended primarily for sustained work in which earlier experience can influence new decisions, such as engineering design, research and product development. In these fields it matters which solutions were found, why they were chosen, which constraints were checked and when a method failed.

Suppose another agent or LLM takes over a project after a long interruption. It could consult the engrams relevant to its current question and recover the original episodes when needed, without rereading the entire history. Likewise, experience of testing a research hypothesis could suggest a way to proceed in a new project if the conditions that matter for transfer have been established.

### Status of the architectural claims

DEC calls for a distinction between four levels of evidence:

| Level | Claim |
|---|---|
| **Concept** | The functions of S3S4Memory and DEC, the division between them and the intended role of experience in the Cognitive Symbiote’s activity have been defined. |
| **Intended behaviour** | The connections to iEWR’s functional areas, the procedure for confirmed writes, and possibilities for shared memory and access control have been described. |
| **Actual implementation** | According to the available account, a person controls the saving of engrams. Recall across sessions on the agent’s own initiative is being studied experimentally. The design alone is insufficient to establish implementation of the other functions. |
| **Evidence from checks** | Results and limitations are established through trials of the relevant version. The DEC code and protocols were not independently checked for this document. |

---

## V. Research hypotheses and tests

### The research question

The main question is whether DEC can use acquired experience to improve the intellectual work that a person and AI do subsequently. Answering it requires isolating the contributions of selection, representation of experience in engrams, semantic links, recall on the agent’s own initiative and attention management. Transfer of experience between agents is a separate line of inquiry.

Observing that an agent found an engram or changed its decision after receiving one does not show that the result improved. Each hypothesis therefore calls for a comparison with an alternative and specifies conditions under which the expected effect would fail to materialize.

### Six testable hypotheses

#### 1. Selective acquisition of experience

**Hypothesis.** DEC can independently identify potentially transferable findings in the course of work, taking account of the person’s goals and preferences, working conditions and feedback.

**Test.** Use episodes in which consequential findings are mixed with information useful only for the current task. Compare DEC’s candidates for retention with manual selection and with retaining the full history. Then assess the usefulness of the selected experience on new tasks, accounting for the cost of acquiring and storing it.

**Evidence against the hypothesis** would include systematically missing important experience, accumulating useless engrams or producing no gain when the experience is used later. Agreement with human selection alone is insufficient as a success criterion.

#### 2. Recall on the agent’s own initiative

**Hypothesis.** During work, DEC recognizes occasions to consult past experience without a specific instruction to remember it.

**Test.** In a new session, give the agent an ordinary assignment without mentioning engrams saved earlier. For instance, after acquiring experience in checking shortened principles, the agent is asked to shorten an engineering rule. Using the same memebase, compare work with and without agent-initiated recall. Include tasks for which there is no suitable experience.

**Evidence against the hypothesis** would include missing relevant experience, frequent unwarranted searches of memory or no improvement in decisions relative to the control condition. This function is the focus of the next DEC experiments.

#### 3. Applicability and transfer of experience

**Hypothesis.** DEC takes account of the circumstances in which experience was acquired and distinguishes cases in which an earlier finding applies, needs qualification or should be rejected.

**Test.** Use new tasks with controlled differences from the original episode. Examples include shortening ordinary reference material, an engineering instruction and an instruction in which omitting a condition changes what it is safe to do. Evaluate engram selection, checking of conditions and recourse to the original episode under uncertainty.

**Evidence against the hypothesis** would include false analogies, failure to account for consequential differences and an increase in errors. Test separately whether experience that cannot be applied directly helps the agent notice a constraint or raise a useful question.

#### 4. Value of semantic links between engrams

**Hypothesis.** Explicit relationships of support, refinement, generalization, exception and contradiction improve the use of experience in tasks where relationships between findings matter.

**Test.** Provide the same corpus as individual engrams and as a connected structure. Compare the entries themselves and the total amount of information and context available. Assess the quality of decisions, the recovery of supporting grounds and the cost of search.

**Evidence against the hypothesis** would include no advantage over individual engrams, an increase in inappropriate recall or costs that outweigh the benefit. A preliminary observation with a densely linked set of engrams appears promising, but does not yet isolate the contribution of the links themselves.

#### 5. Managing human attention

**Hypothesis.** DEC can choose when and how to bring past experience to a person’s attention so that important decisions are made in time and unnecessary interruptions are reduced.

**Test.** Use the same set of signals of varying urgency to compare immediate notification, straightforward delayed notification and DEC’s context-sensitive choice. Measure missed consequential signals, timeliness of intervention, unnecessary interruptions and the cost of returning to the task. The agent may use experience independently only within its authority.

**Evidence against the hypothesis** would include important signals arriving late, poorer collaboration or no gain over simple notification rules. A lower message count means little until its consequences have been assessed.

#### 6. Transfer of experience between agents

**Hypothesis.** An independent S3S4Memory can preserve consequential experience across changes of LLM or agent environment and make it useful for continuing the work.

**Test.** One agent acquires experience. A different agent receives a new task and access to the same corpus without the full history of the previous session. Evaluate technical access, recovery of the conditions of applicability, decision quality and integration costs. For shared access, also test permissions, conflicting changes and contradictory findings.

**Evidence against the hypothesis** would include an inability to use accessible experience or transfer costs that cancel out its benefit. If the new agent can only read engrams through an API or MCP, that establishes data access. Whether the experience transfers to the work remains open.

### Comparing the mechanisms

DEC should be tested through successive comparisons that isolate each component’s contribution. If the components cannot be separated, the conclusion applies to the tested configuration as a whole.

| Function under study | Main comparison |
|---|---|
| Long-term memory | Work without memory and with access to previous episodes |
| Representation of experience | Original episodes and engrams with comparable content |
| Semantic relationships | The same corpus with and without links |
| Agent-initiated recall | The same memebase with and without DEC taking the initiative to consult it |
| Attention management | The same signals under different rules for presenting them |
| Transfer between agents | Continuing the work in the original execution environment and in a new one |

Where possible, hold the underlying LLM, tools, inputs, context budget, computational resources and outcome criteria constant. Run repeated trials, include tasks with suitable and unsuitable experience, and record the conditions of each run. If one configuration received more useful information, an observed gain cannot automatically be attributed to DEC’s design.

The built-in memory of ChatGPT, Claude and other systems provides a practical benchmark. Differences between models and the limited visibility of their internal mechanisms restrict causal inference. The trial report should record those limits.

### Outcome criteria

Each experiment assesses four groups of observable consequences:

- **Recall and applicability.** Was suitable experience found? Were its conditions taken into account and exceptions recognized? Were any calls to memory unnecessary?
- **Change in the work.** Did the experience lead to a meaningful check, a better choice of method, discovery of a constraint or correction of a decision?
- **Fitness of the result.** Does the result meet the requirements, and is there independent evidence that it does?
- **Costs.** How much time, computation, context, memory activity and human attention did the observed effect cost?

Choose measures to suit the task. In an engineering project, check detection of a consequential constraint and the quality of implementation. In research, check whether the hypotheses can be distinguished. In joint work, assess the timeliness of the signal and the consequences of interruption. Negative cases deserve particular attention: outdated experience, false analogies and instances where recall made the result worse.

To assess the effect of DEC, distinguish retrieving an engram, using it and establishing that its use helped. Reliable conclusions require reproducible comparisons. A single successful session or the agent’s account of its own actions is insufficient.

### Current state and the next cycle

**At present**, a person decides whether to save an engram. Work is under way on agent-initiated recall across sessions and on declining transfer when conditions have changed. There is a promising preliminary observation for linked engrams, but their independent contribution has yet to be established.

**Next experiments.** Compare individual and linked engrams, investigate independent selection of experience, test when to contact the person, and use feedback to refine acquisition and recall criteria while distinguishing genuinely useful experience from experience that is often used but wrong. A separate line of work concerns a shared server-based memebase and tests of transfer between agent environments, accounting for access and concurrent changes.

This account describes the DEC research under discussion. It does not report an audit of an iEWR distribution. The actual implementation and test results for a particular version must be established from its code, STATUS.md and test records.

---

## VI. Research on cognition relevant to DEC

DEC draws on several research traditions. Philosophy of mind helps frame the question of where the boundaries of a cognitive system lie. The psychology of memory and attention helps identify functions worth investigating. Classical and contemporary AI provide engineering precedents and ways to compare systems. The sources differ in status. A philosophical hypothesis, an experimental finding and an engineering method provide different kinds of grounds for design.

### Conceptual foundations

#### 4E cognition — the body, the environment and action

**4E cognition** brings together four approaches to cognition: *embodied, embedded, enactive* and *extended cognition*. They offer different accounts of how cognitive processes relate to the body, the environment and activity. These approaches form a family rather than a single theory.

| Approach | Main idea | Possible application to DEC |
|---|---|---|
| **Embodied cognition** | Bodily and sensorimotor capacities help shape cognition. | A limited analogy suggests taking account of the conditions of perception and action under which experience was acquired. |
| **Embedded cognition** | The environment and available resources support the performance of cognitive tasks. | Consider project context, constraints and tools when evaluating the applicability of experience. |
| **Enactive cognition** | Cognition is studied through an organism’s active, primarily sensorimotor engagement with its environment. | An analogy for connecting the use of experience with the consequences of action and with feedback. |
| **Extended cognition** | Under certain conditions, external resources can constitute part of a cognitive process. | Investigate the role of external memory in the shared activity loop of a person and AI. |

The distinction between **embedded** and **extended** matters. Supporting cognitive work is one claim. Constituting part of the cognitive process is another. For DEC, the actual role S3S4Memory plays in the work needs investigation. Access to the memebase alone cannot establish that role.

Academic overviews include [“Embodied Cognition” in the Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/embodied-cognition/), [“Embodied Cognition” in the Routledge Encyclopedia of Philosophy](https://www.rep.routledge.com/articles/thematic/embodied-cognition/v-1) and [Newen and Gallagher, “4E Cognition” (2026)](https://oecs.mit.edu/pub/c7fncv7f/).

#### The extended mind

[Andy Clark and David Chalmers, “The Extended Mind” (1998)](https://consc.net/papers/extended.html), consider whether external resources can, under certain conditions, become constituents of cognition. This is one philosophical basis for the **Cognitive Symbiote**.

For DEC, it raises a question about organizing the joint work of a person, AI, memory and tools. Under what conditions does external memory actually influence reasoning and action? The paper offers a conceptual perspective. Criteria for the effectiveness of a particular engineering architecture must be established separately.

#### Distributed cognition

[Edwin Hutchins, *Cognition in the Wild* (1995)](https://mitpress.mit.edu/9780262581462/cognition-in-the-wild/), examines how navigational work is distributed across participants, instruments, records and procedures. For DEC, this gives us reason to consider continuity of intellectual work at the level of the interacting system. Assessment of transfer between agents should cover rules for coordination, access and use alongside the availability of shared memory.

### Cognitive and engineering mechanisms

#### Case-based reasoning

**Case-based reasoning (CBR)** is DEC’s closest classical engineering precedent for working with acquired experience. [Aamodt and Plaza (1994)](https://www.iiia.csic.es/~enric/papers/Aamodt_1994_Case.pdf) describe the cycle **Retrieve → Reuse → Revise → Retain**. Find an earlier case, apply it to a new task, check and revise the solution, and retain the experience gained.

Retrieving, transferring and updating experience already have an engineering tradition. DEC therefore warrants comparison with CBR and contemporary agent memory systems. DEC’s own question concerns how these functions work together with selective attention, sustained engineering activity and human participation.

#### Episodes, generalizations and associative recall

The model of [McClelland, McNaughton and O’Reilly (1995)](https://stanford.edu/~jlmcc/papers/McCMcNaughtonOReilly95.pdf) distinguishes complementary systems of learning and memory. For DEC, it informs the functional distinction between an original episode and a generalized finding. Experiments by [Anderson and Pichert (1978)](https://doi.org/10.1016/S0022-5371(78)90485-1) show that recall depends on the current perspective. The model of [Collins and Loftus (1975)](https://doi.org/10.1037/0033-295X.82.6.407) proposes a mechanism for the associative spread of activation. These distinct lines of research inform two design questions: **when to recall experience** and **which related grounds to recover when doing so**.

[Anderson and Schooler (1991)](https://doi.org/10.1111/j.1467-9280.1991.tb00174.x) relate the accessibility of memories to statistical patterns of access to information in the environment. For DEC, this suggests investigating dynamic priorities for engrams. No particular weighting rule follows from the paper.

#### Cognitive offloading

The review by [Risko and Gilbert (2016)](https://doi.org/10.1016/j.tics.2016.07.002) describes transferring some cognitive operations to the external environment. It is relevant to assessing human workload and the benefits of consulting external memory. Separating the memebase from the LLM’s context is a distinct architectural decision that cannot be derived from this research alone.

#### Prospective memory

Prospective memory lets us remember a **previously intended action** when an event occurs or a particular time arrives. For DEC this offers an analogy for deferred recall, such as returning to a check of consequential conditions when a revised instruction arrives.

The analogy has a limit. DEC also investigates how an agent might discover a new occasion to apply experience when no corresponding action had been planned. See [Bugg, McDaniel and Einstein, “Event-Based Prospective Remembering” (2013)](https://doi.org/10.1093/oxfordhb/9780195376746.013.0018).

#### Metacognition

Research on metacognition examines how cognitive processes are evaluated and directed. [Nelson and Narens, “Why Investigate Metacognition?” (1994)](https://sites.socsci.uci.edu/~lnarens/1994/Nelson%26Narens_Book%20Chapter_1994.pdf), distinguish **monitoring** (assessing the state of cognition) from **control** (directing what happens next).

For DEC this suggests functional questions. Are there sufficient grounds to apply an engram? When should the agent recover the original episode, continue searching or decline to transfer the finding? These are engineering questions about assessing and directing AI actions. They require no assumption of humanlike self-awareness.

#### Cognitive control and interruption management

Research on task switching shows the importance of current goals and of the cost of resuming work after an interruption. This motivates investigating when DEC should contact the person, as discussed in Section III. A further question is whether memory can help **resume an interrupted line of reasoning** by preserving the grounds needed for the work.

See [Altmann and Trafton, “Memory for Goals” (2002)](https://doi.org/10.1207/s15516709cog2601_2), [Trafton et al., “Preparing to Resume an Interrupted Task” (2003)](https://interruptions.net/literature/Trafton-IJHCS03.pdf) and [Iqbal and Bailey, “Effects of Intelligent Notification Management on Users and Their Tasks” (2008)](https://doi.org/10.1145/1357054.1357070).

### Direct comparisons with contemporary agent memory systems

Contemporary agent systems already address several of the problems relevant to DEC. Comparisons must therefore examine **what existing systems actually do**. A broad distinction between memory and access to information tells us too little.

| Work | Approach demonstrated | What to compare with DEC |
|---|---|---|
| **[MemGPT](https://arxiv.org/abs/2310.08560)** — Packer et al. (2023) | Virtual context management through memory tiers and interrupts, studied on long documents and multi-session conversations. | Management of memory availability and context. A separate question is the acquisition of transferable engineering experience. |
| **[Generative Agents](https://doi.org/10.1145/3586183.3606763)** — Park et al. (2023) | A stream of observations, memory retrieval, reflection and planning of agents’ behaviour in a simulation. | Agent-initiated recall and the formation of generalizations. Their contribution to real engineering decisions needs separate assessment. |
| **[Reflexion](https://proceedings.neurips.cc/paper_files/paper/2023/hash/1b44b878bb782e6954cd888628510e90-Abstract-Conference.html)** — Shinn et al. (2023) | Verbal reflection on feedback and episodic memory for subsequent attempts without changing LLM weights. | Learning from outcomes without further training of the model. A separate question is transfer between tasks and agents. |
| **[A-MEM](https://proceedings.neurips.cc/paper_files/paper/2025/hash/19909c36f51abc4856b4560aff3d36d6-Abstract-Conference.html)** — Xu et al. (2025) | Dynamic organization of linked memory entries, construction of links and updating of contextual attributes. | The value of semantic links and of memory evolving over time. **Linked memory in itself does not distinguish DEC.** |
| **[Mem0](https://arxiv.org/abs/2504.19413)** — Chhikara et al. (2025) | Automated extraction, consolidation and retrieval of long-term memories. A graph-based variant was also studied. | Quality of selection and recall, cost of working with memory and applicability of the findings beyond dialogue tests. |

DEC’s distinct research question is whether **organizing experience acquisition, applicability checks, selective attention and human interaction together** improves the results of sustained engineering work. This is a question for testing. An advantage over the systems listed above has yet to be established.

### Further research analogies

#### Transactive memory

Transactive memory concerns the distribution of knowledge within a group and what its members understand about **who knows what**. [Wegner, Erber and Raymond (1991)](https://pubmed.ncbi.nlm.nih.gov/1774630/) provide grounds for investigating how collective experience is organized. For DEC, the provenance of engrams, the areas of expertise of those doing the work and the rules for consulting them all matter. A shared memory server alone does not create these relationships.

#### Memory reconsolidation

Research on reconsolidation examines the conditions under which previously formed memories change after recall. See the review by [Nader and Einarsson, “Memory Reconsolidation: An Update” (2010)](https://doi.org/10.1111/j.1749-6632.2010.05443.x).

For DEC, this is an analogy for revising engrams in light of new results. Updating an information object requires its own rules for versioning, preserving provenance and recording the grounds for change. Such an update does not reproduce neurobiological reconsolidation.

### Significance for DEC research

These traditions play different roles. **4E cognition, the extended mind and distributed cognition** help define the boundaries of the cognitive system under consideration. **CBR** provides an important engineering point of comparison. Research on memory, metacognition and interruptions suggests functions and effects that can be tested experimentally.

---

## Selected scientific and engineering sources

An annotated selection of publications relevant to DEC. The groupings reflect their role in the research and carry no judgement about the scientific standing of the works.

### Key sources

**1. Clark, A., & Chalmers, D. (1998). *The Extended Mind*.** *Analysis, 58*(1), 7–19.\
[Article](https://consc.net/papers/extended.html).\
The philosophical hypothesis that external resources can participate in cognitive processes. A conceptual foundation of the Cognitive Symbiote.

**2. Aamodt, A., & Plaza, E. (1994). *Case-Based Reasoning: Foundational Issues, Methodological Variations, and System Approaches*.** *AI Communications, 7*(1), 39–59.\
[Article](https://www.iiia.csic.es/~enric/papers/Aamodt_1994_Case.pdf).\
An engineering precedent for retrieving, applying, revising and retaining experience, and a basis for comparing DEC with CBR.

**3. McClelland, J. L., McNaughton, B. L., & O’Reilly, R. C. (1995). *Why There Are Complementary Learning Systems in the Hippocampus and Neocortex: Insights from the Successes and Failures of Connectionist Models of Learning and Memory*.** *Psychological Review, 102*(3), 419–457.\
[Article](https://stanford.edu/~jlmcc/papers/McCMcNaughtonOReilly95.pdf).\
A functional analogy between memory for individual episodes and the formation of generalized experience.

**4. Anderson, R. C., & Pichert, J. W. (1978). *Recall of Previously Unrecallable Information Following a Shift in Perspective*.** *Journal of Verbal Learning and Verbal Behavior, 17*(1), 1–12.\
[Article](https://doi.org/10.1016/S0022-5371(78)90485-1).\
Shows how recall depends on the current perspective. Suggests using the question at hand as a cue for recall.

**5. Collins, A. M., & Loftus, E. F. (1975). *A Spreading-Activation Theory of Semantic Processing*.** *Psychological Review, 82*(6), 407–428.\
[Article](https://doi.org/10.1037/0033-295X.82.6.407).\
Associative activation of related knowledge offers an analogy for recalling a connected structure of engrams.

**6. Nelson, T. O., & Narens, L. (1994). *Why Investigate Metacognition?*** In: J. Metcalfe and A. P. Shimamura (eds.), *Metacognition: Knowing about Knowing*, 1–25. MIT Press.\
[Chapter](https://sites.socsci.uci.edu/~lnarens/1994/Nelson%26Narens_Book%20Chapter_1994.pdf).\
Distinguishes monitoring from control. Relevant to judging whether experience applies and directing the search that follows.

**7. Bugg, J. M., McDaniel, M. A., & Einstein, G. O. (2013). *Event-Based Prospective Remembering: An Integration of Prospective Memory and Cognitive Control Theories*.** In: *The Oxford Handbook of Cognitive Psychology*, 267–282.\
[Chapter](https://doi.org/10.1093/oxfordhb/9780195376746.013.0018).\
Remembering an intended action when an event occurs offers an analogy for deferred recall.

**8. Lee, K.-H., Chen, X., Furuta, H., Canny, J., & Fischer, I. (2024). *A Human-Inspired Reading Agent with Gist Memory of Very Long Contexts*.** *Proceedings of ICML 2024, PMLR 235*, 26396–26415.\
[Article](https://proceedings.mlr.press/v235/lee24c.html).\
ReadAgent uses compact gist memory and returns to the original text when details need to be recovered.

**9. Iqbal, S. T., & Bailey, B. P. (2008). *Effects of Intelligent Notification Management on Users and Their Tasks*.** *Proceedings of CHI 2008*, 93–102.\
[Article](https://doi.org/10.1145/1357054.1357070).\
Examines when to present notifications and informs DEC’s hypothesis about timely intervention.

### Additional sources

**10. Newen, A., & Gallagher, S. (2026). *4E Cognition*.** *Open Encyclopedia of Cognitive Science*, version of 27 August 2026.\
[Review](https://oecs.mit.edu/pub/c7fncv7f/).\
An overview of the four approaches within 4E cognition and the differences between them.

**11. Hutchins, E. (1995). *Cognition in the Wild*.** MIT Press.\
[Book](https://mitpress.mit.edu/9780262581462/cognition-in-the-wild/).\
Cognitive work distributed across people and tools provides a context for studying collective experience.

**12. Risko, E. F., & Gilbert, S. J. (2016). *Cognitive Offloading*.** *Trends in Cognitive Sciences, 20*(9), 676–688.\
[Review](https://doi.org/10.1016/j.tics.2016.07.002).\
Human cognitive offloading through external resources raises the question of how attention is organized within the symbiote.

**13. Anderson, J. R., & Schooler, L. J. (1991). *Reflections of the Environment in Memory*.** *Psychological Science, 2*(6), 396–408.\
[Article](https://doi.org/10.1111/j.1467-9280.1991.tb00174.x).\
Relates the accessibility of information to its history of use. Suggests hypotheses about recall priorities.

**14. Wegner, D. M., Erber, R., & Raymond, P. (1991). *Transactive Memory in Close Relationships*.** *Journal of Personality and Social Psychology, 61*(6), 923–929.\
[Article](https://pubmed.ncbi.nlm.nih.gov/1774630/).\
Examines the distribution of knowledge within a group and what members understand about who holds it.

**15. Nader, K., & Einarsson, E. Ö. (2010). *Memory Reconsolidation: An Update*.** *Annals of the New York Academy of Sciences, 1191*, 27–41.\
[Review](https://doi.org/10.1111/j.1749-6632.2010.05443.x).\
Changes in previously formed memories after recall offer an analogy for revising engrams.

### Contemporary agent memory systems for direct comparison

**16. Packer, C., Wooders, S., Lin, K., Fang, V., Patil, S. G., Stoica, I., & Gonzalez, J. E. (2023). *MemGPT: Towards LLMs as Operating Systems*.** arXiv:2310.08560.\
[Preprint](https://arxiv.org/abs/2310.08560).\
Virtual management of memory tiers, context and interrupts for prolonged interactions with LLMs.

**17. Park, J. S., O’Brien, J. C., Cai, C. J., Morris, M. R., Liang, P., & Bernstein, M. S. (2023). *Generative Agents: Interactive Simulacra of Human Behavior*.** *Proceedings of UIST 2023*, Article 2, 1–22.\
[Article](https://doi.org/10.1145/3586183.3606763).\
A memory stream, reflection and planning. A close engineering precedent for consulting experience on the agent’s own initiative.

**18. Shinn, N., Cassano, F., Gopinath, A., Narasimhan, K., & Yao, S. (2023). *Reflexion: Language Agents with Verbal Reinforcement Learning*.** *Advances in Neural Information Processing Systems, 36*.\
[Article](https://proceedings.neurips.cc/paper_files/paper/2023/hash/1b44b878bb782e6954cd888628510e90-Abstract-Conference.html).\
Verbal feedback and episodic memory to improve subsequent attempts without changing model weights.

**19. Xu, W., Liang, Z., Mei, K., Gao, H., Tan, J., & Zhang, Y. (2025). *A-Mem: Agentic Memory for LLM Agents*.** *Advances in Neural Information Processing Systems, 38*.\
[Article](https://proceedings.neurips.cc/paper_files/paper/2025/hash/19909c36f51abc4856b4560aff3d36d6-Abstract-Conference.html).\
Linked memory that is updated dynamically, offering a direct comparison with the organization and development of DEC engrams.

**20. Chhikara, P., Khant, D., Aryan, S., Singh, T., & Yadav, D. (2025). *Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory*.** arXiv:2504.19413. ECAI 2025 proceedings (published online in 2026).\
[Preprint](https://arxiv.org/abs/2504.19413) · [Published version](https://doi.org/10.3233/FAIA251160).\
Extraction and consolidation of long-term memories, a graph-based extension and comparative trials on dialogue tasks.
