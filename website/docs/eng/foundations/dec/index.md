# DEC — managing experience and attention

**Dynamic Engram Control (DEC)** is a conceptual model for how people and AI can draw on the experience they gain by working together. Which lessons from today’s task are worth keeping? When will they matter again? When should the agent bring one to a person’s attention?

[Full text of DEC](https://github.com/instantiatio/ewr/blob/main/foundations/eng/dec.md)

## How experience is stored

**S3S4Memory** is an external long-term memory that stores experience in **engrams**. An engram connects a finding or method to the episode it came from, the conditions under which it applies and the cues that make it worth recalling. This lets the agent check what supports the finding and whether it applies to the new task.

DEC’s role is to connect that experience to the work at the right moment. Only the finding and the evidence needed for the next decision need to enter the AI’s working context. The original episode remains available when details matter.

## When an earlier finding is worth recalling

Editing the AI-native-first principles raised a practical question. How do you shorten a rule and keep the condition that determines what someone should do? One way to check is to take a single case and apply both wordings to it. If they lead to different decisions, restore the condition that changed the choice.

This lesson could help an agent editing an engineering instruction in a later session. In the scenario under study, the agent recognizes the connection and checks whether the shorter wording changes what a reader would do. If checking the draft is within its assignment, the agent can do so independently. If it discovers a constraint that changes a decision the person is about to make, the person needs to hear about it before deciding. A less urgent issue can wait for a natural break.

## What the research tests

In the experiment described in the 19 November 2026 edition, AI proposes engrams and a person decides which to save. Recall across sessions on the agent’s own initiative is under experimental study. Updating memory autonomously, choosing when to involve a person and transferring experience between agent environments remain research questions.

Assessing DEC’s value means comparing the quality of engineering decisions, errors in transferring a lesson, and costs, including demands on human attention. Recalling an engram may change a decision. Whether the experience improved that decision is a separate question for comparative trials.

## DEC in EWR S34 8.0.6 {#dec-in-ewr-s3s4-805}

In the DEC model, S3S4Memory is the long-term store for experience. In EWR S34 8.0.6, a Memebase folder holds those records as Markdown files. When you connect it, DEC helps the agent find relevant decisions and methods from earlier tasks and check whether they apply to the current one. The agent can propose a new entry and saves it when you confirm or ask directly. [How to connect memory](/ewr/eng/try/#external-memory) · [How DEC uses an entry](https://github.com/instantiatio/ewr-s34/blob/8.0.6/docs/DEC.md#find-experience)

[Foundations](/ewr/eng/foundations/) · [Русский](/ewr/ru/foundations/dec/)
